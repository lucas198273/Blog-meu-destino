import { env } from '../config/env';
import { ApiError } from './errors';
import type { ApiResponse, PaginatedData } from '../types/api';

/**
 * Único cliente HTTP do frontend.
 * - Somente GET (site público de leitura — sem POST/PUT/PATCH/DELETE).
 * - Sem Authorization (não autentica).
 * - Envia X-Tenant-Slug automaticamente.
 * - Deduplica requisições GET simultâneas idênticas em voo.
 * - Guarda a última resposta boa de cada GET (memória + localStorage):
 *   se a API responder 429, devolve o conteúdo em cache em vez de quebrar a página.
 * - Em 429, respeita Retry-After / RateLimit-Reset e pausa novas chamadas
 *   até o fim da espera (backoff), sem repetir a requisição.
 */

export interface RequestOptions {
  tenantSlug?: string;
  signal?: AbortSignal;
}

const inFlightRequests = new Map<string, Promise<ApiResponse<unknown>>>();

/** Última resposta boa por chave (slug::path). */
const lastGoodResponses = new Map<string, ApiResponse<unknown>>();
const STORAGE_PREFIX = 'md:lastgood:';
/** Não guarda em localStorage respostas maiores que isso (limite de cota). */
const MAX_STORED_CHARS = 200_000;

/** Enquanto Date.now() < blockedUntil, não chamamos a API (backoff após 429). */
let blockedUntil = 0;
const DEFAULT_BACKOFF_MS = 30_000;
const MAX_BACKOFF_MS = 15 * 60_000;

export const RATE_LIMIT_MESSAGE =
  'Muitas consultas em pouco tempo. Aguarde alguns instantes e tente novamente.';

function readLastGood<T>(key: string): ApiResponse<T> | null {
  const memory = lastGoodResponses.get(key);
  if (memory) return memory as ApiResponse<T>;
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ApiResponse<T>;
    lastGoodResponses.set(key, parsed as ApiResponse<unknown>);
    return parsed;
  } catch {
    return null;
  }
}

function writeLastGood(key: string, payload: ApiResponse<unknown>): void {
  lastGoodResponses.set(key, payload);
  try {
    const raw = JSON.stringify(payload);
    if (raw.length <= MAX_STORED_CHARS) localStorage.setItem(STORAGE_PREFIX + key, raw);
  } catch {
    // localStorage indisponível ou cheio: o cache em memória continua valendo.
  }
}

/** Calcula a espera após um 429 a partir de Retry-After ou RateLimit-Reset (segundos). */
function backoffMs(res: Response): number {
  const retryAfter = Number(res.headers.get('retry-after'));
  const reset = Number(res.headers.get('ratelimit-reset'));
  const seconds = retryAfter > 0 ? retryAfter : reset > 0 ? reset : 0;
  const ms = seconds > 0 ? seconds * 1000 : DEFAULT_BACKOFF_MS;
  return Math.min(ms, MAX_BACKOFF_MS);
}

/** GET de item único: devolve `data` do envelope. */
export async function apiGet<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const payload = await request<T>(path, options);
  return payload.data as T;
}

/**
 * GET de lista paginada: o backend devolve `{ items, meta }` dentro de `data`.
 */
export async function apiGetList<T>(
  path: string,
  options: RequestOptions = {},
): Promise<PaginatedData<T>> {
  const payload = await request<PaginatedData<T>>(path, options);
  return payload.data ?? { items: [], meta: { page: 1, limit: 0, total: 0, totalPages: 1 } };
}

async function request<T>(
  path: string,
  options: RequestOptions,
): Promise<ApiResponse<T>> {
  const slug = options.tenantSlug ?? env.DEFAULT_TENANT_SLUG;
  const cacheKey = `${slug}::${path}`;
  const dedupKey = options.signal ? null : cacheKey;

  if (dedupKey) {
    const existing = inFlightRequests.get(dedupKey);
    if (existing) return existing as Promise<ApiResponse<T>>;
  }

  const promise = executeRequest<T>(path, slug, cacheKey, options.signal);

  if (dedupKey) {
    inFlightRequests.set(dedupKey, promise as Promise<ApiResponse<unknown>>);
    promise.finally(() => {
      inFlightRequests.delete(dedupKey);
    }).catch(() => undefined);
  }

  return promise;
}

/** 429 (ou pausa ativa): usa o último conteúdo bom; sem cache, erro 429 amigável. */
function fallbackOrThrow<T>(cacheKey: string, message?: string): ApiResponse<T> {
  const cached = readLastGood<T>(cacheKey);
  if (cached) return cached;
  throw new ApiError(message || RATE_LIMIT_MESSAGE, 429);
}

async function executeRequest<T>(
  path: string,
  slug: string,
  cacheKey: string,
  signal?: AbortSignal,
): Promise<ApiResponse<T>> {
  // Backoff: depois de um 429, não insiste na API até acabar a espera.
  if (Date.now() < blockedUntil) {
    return fallbackOrThrow<T>(cacheKey);
  }

  let res: Response;
  try {
    res = await fetch(`${env.API_URL}${path}`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        ...(slug ? { 'X-Tenant-Slug': slug } : {}),
      },
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new ApiError('Erro de rede ao consultar o servidor.', 0);
  }

  // Lê como texto e só então faz o parse: um 429 do limitador antigo vinha
  // em texto puro ("Too many requests..."), e res.json() quebrava com
  // "Resposta inválida do servidor.".
  let text = '';
  try {
    text = await res.text();
  } catch {
    text = '';
  }
  let payload: ApiResponse<T> | null = null;
  if (text.trim()) {
    try {
      payload = JSON.parse(text) as ApiResponse<T>;
    } catch {
      payload = null;
    }
  }

  if (res.status === 429) {
    blockedUntil = Date.now() + backoffMs(res);
    return fallbackOrThrow<T>(cacheKey, payload?.message);
  }

  if (!payload || typeof payload !== 'object') {
    throw new ApiError('Resposta inválida do servidor.', res.status);
  }

  if (!res.ok || payload.success !== true) {
    throw new ApiError(payload.message || `Erro ${res.status}`, res.status);
  }

  writeLastGood(cacheKey, payload as ApiResponse<unknown>);
  return payload;
}

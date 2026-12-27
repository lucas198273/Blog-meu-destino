import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { blogApi } from '../api/blog';
import type { ListBlogPostsParams } from '../types/blog';
import { listCategoryTreeItems } from '../lib/categoryTree';

/**
 * Hooks do domínio blog. Todas as queries são anônimas — o backend
 * filtra automaticamente para status='published' quando não há JWT.
 */
export function usePosts(params: ListBlogPostsParams = {}) {
  return useQuery({
    queryKey: ['blog', 'posts', params],
    queryFn: () => blogApi.listPosts(params),
    placeholderData: keepPreviousData,
  });
}

export function usePostsForCategoryTree(
  params: ListBlogPostsParams,
  categoryIds: string[],
) {
  return useQuery({
    queryKey: ['blog', 'posts', params, 'category-tree', categoryIds],
    queryFn: () => {
      if (categoryIds.length === 0) {
        return blogApi.listPosts(params);
      }
      if (categoryIds.length === 1) {
        return blogApi.listPosts({ ...params, category: categoryIds[0] });
      }
      return listCategoryTreeItems(
        (requestParams) => blogApi.listPosts(requestParams),
        params,
        categoryIds,
      );
    },
    placeholderData: keepPreviousData,
  });
}

export function usePost(idOrSlug: string) {
  return useQuery({
    queryKey: ['blog', 'post', idOrSlug],
    queryFn: () => blogApi.getPost(idOrSlug),
    enabled: idOrSlug !== '',
    staleTime: 5 * 60_000,
  });
}

/** Produtos ativos associados a um post (GET /api/blog/posts/:id/products). */
export function usePostProducts(postId: string) {
  return useQuery({
    queryKey: ['blog', 'post', postId, 'products'],
    queryFn: () => blogApi.listPostProducts(postId),
    enabled: postId !== '',
    staleTime: 5 * 60_000,
  });
}

export function useBlogCategories() {
  return useQuery({
    queryKey: ['blog', 'categories'],
    queryFn: () => blogApi.listCategories(),
    staleTime: 10 * 60_000,
  });
}

export function useBlogCategory(slugOrId: string) {
  return useQuery({
    queryKey: ['blog', 'category', slugOrId],
    queryFn: () => blogApi.getCategory(slugOrId),
    enabled: slugOrId !== '',
    staleTime: 10 * 60_000,
  });
}

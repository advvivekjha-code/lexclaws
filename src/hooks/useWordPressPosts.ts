import { useCallback, useEffect, useRef, useState } from 'react';
import { BlogPost } from '../types';
import {
  fetchWordPressPost,
  fetchWordPressPosts,
  getWordPressErrorMessage,
  isWordPressConfigured,
} from '../services/wordpress';

interface PostsState {
  posts: BlogPost[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  hasMore: boolean;
}

export function useWordPressPosts(): PostsState & { configured: boolean; loadMore: () => void } {
  const [state, setState] = useState<PostsState>({
    posts: [],
    loading: isWordPressConfigured,
    loadingMore: false,
    error: null,
    hasMore: true,
  });
  const pageRef = useRef(1);
  const loadingRef = useRef(false);

  useEffect(() => {
    if (!isWordPressConfigured) return;
    let active = true;
    loadingRef.current = true;
    fetchWordPressPosts(1)
      .then(({ posts, totalPages }) => {
        if (!active) return;
        pageRef.current = 1;
        setState({ posts, loading: false, loadingMore: false, error: null, hasMore: totalPages > 1 });
      })
      .catch((error) => active && setState({
        posts: [], loading: false, loadingMore: false, error: getWordPressErrorMessage(error), hasMore: false,
      }))
      .finally(() => { loadingRef.current = false; });
    return () => { active = false; };
  }, []);

  const loadMore = useCallback(() => {
    if (!isWordPressConfigured || !state.hasMore || loadingRef.current) return;
    loadingRef.current = true;
    setState((previous) => ({ ...previous, loadingMore: true, error: null }));
    const nextPage = pageRef.current + 1;

    fetchWordPressPosts(nextPage)
      .then(({ posts, totalPages }) => {
        pageRef.current = nextPage;
        setState((previous) => ({
          ...previous,
          posts: [...previous.posts, ...posts],
          loadingMore: false,
          hasMore: nextPage < totalPages,
        }));
      })
      .catch((error) => setState((previous) => ({
        ...previous, loadingMore: false, error: getWordPressErrorMessage(error), hasMore: false,
      })))
      .finally(() => { loadingRef.current = false; });
  }, [state.hasMore]);

  return { ...state, configured: isWordPressConfigured, loadMore };
}

export function useWordPressPost(slug: string): { post: BlogPost | null; loading: boolean; error: string | null; configured: boolean } {
  const [state, setState] = useState<{ post: BlogPost | null; loading: boolean; error: string | null }>({
    post: null,
    loading: isWordPressConfigured,
    error: null,
  });

  useEffect(() => {
    if (!isWordPressConfigured) return;
    let active = true;
    setState({ post: null, loading: true, error: null });
    fetchWordPressPost(slug)
      .then((post) => active && setState({ post, loading: false, error: null }))
      .catch((error) => active && setState({ post: null, loading: false, error: getWordPressErrorMessage(error) }));
    return () => { active = false; };
  }, [slug]);

  return { ...state, configured: isWordPressConfigured };
}

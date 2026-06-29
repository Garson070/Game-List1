import { useEffect, useRef } from 'react';

interface UseInfiniteScrollParams {
  hasMore: boolean;
  onLoadMore: () => void;
  loadTrigger: number;
  rootMargin?: string;
}

/**
 * Нативная подгрузка по скроллу через IntersectionObserver (без библиотек).
 * Рендерим возвращённый ref-«сентинел» в конце списка: как только он попадает
 * во вьюпорт — дёргаем onLoadMore.
 */
export const useInfiniteScroll = ({
  hasMore,
  onLoadMore,
  loadTrigger,
  rootMargin = '100px',
}: UseInfiniteScrollParams) => {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const onLoadMoreRef = useRef(onLoadMore);

  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  });

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onLoadMoreRef.current();
        }
      },
      { rootMargin, threshold: 0 },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasMore, loadTrigger, rootMargin]);

  return sentinelRef;
};

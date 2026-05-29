import { useEffect, useRef, useCallback } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface InfiniteScrollProps {
  /** Called when the sentinel enters the viewport. Fetch your next page here. */
  onLoadMore: () => void;
  /** Set to true while a fetch is in progress to prevent duplicate calls. */
  isLoading?: boolean;
  /** Set to true when there are no more pages to load. */
  hasMore: boolean;
  /** Your list items / content to render. */
  children: React.ReactNode;
  /** How much of the sentinel must be visible before firing (0–1). Default: 0.1 */
  threshold?: number;
  /** Margin around the root (CSS syntax). Default: "0px" */
  rootMargin?: string;
  /** Custom loading indicator. Renders below children while isLoading is true. */
  loader?: React.ReactNode;
  /** Content to show when hasMore is false. */
  endMessage?: React.ReactNode;
  /** className applied to the outer wrapper div. */
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * InfiniteScroll
 *
 * A generic, performant infinite-scroll wrapper built on IntersectionObserver.
 * Drop your list inside and supply `onLoadMore`, `isLoading`, and `hasMore`.
 *
 * @example
 * <InfiniteScroll
 *   onLoadMore={fetchNextPage}
 *   isLoading={isFetching}
 *   hasMore={hasNextPage}
 *   loader={<Spinner />}
 *   endMessage={<p>You've reached the end!</p>}
 * >
 *   {items.map(item => <Card key={item.id} {...item} />)}
 * </InfiniteScroll>
 */
export function InfiniteScroll({
  onLoadMore,
  isLoading,
  hasMore,
  children,
  threshold = 0.1,
  rootMargin = "0px",
  loader,
  endMessage,
  className,
}: InfiniteScrollProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Stable callback reference so the observer doesn't re-register on every render
  const handleIntersect = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry.isIntersecting && hasMore && !isLoading) {
        onLoadMore();
      }
    },
    [hasMore, isLoading, onLoadMore]
  );

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(handleIntersect, {
      threshold,
      rootMargin,
    });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [handleIntersect, threshold, rootMargin]);

  const defaultLoader = (
    <div style={{ textAlign: "center", padding: "1rem", color: "#888" }}>
      Loading…
    </div>
  );

  return (
    <div className={className}>
      {children}

      {/* Loading indicator */}
      {isLoading && (loader ?? defaultLoader)}

      {/* Sentinel: invisible element that triggers onLoadMore */}
      {/* Rendered only while there are more pages and we're not already loading */}
      {hasMore && !isLoading && (
        <div
          ref={sentinelRef}
          aria-hidden="true"
          style={{ height: 1, width: "100%" }}
        />
      )}

      {/* End-of-list message */}
      {!hasMore && !isLoading && endMessage}
    </div>
  );
}

export default InfiniteScroll;
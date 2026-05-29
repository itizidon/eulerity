import { useMemo, useState } from "react";

export const usePagination = <T,>(
  data: T[],
  pageSize: number
) => {
  const [page, setPage] = useState(1);

  const paginatedData = useMemo(() => {
    return data.slice(0, page * pageSize);
  }, [data, page, pageSize]);

  const totalPages = Math.ceil(
    data.length / pageSize
  );

  const hasMore = page < totalPages;

  return {
    page,
    setPage,
    totalPages,
    paginatedData,
    hasMore,
  };
};

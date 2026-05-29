// src/pages/PetsPage.tsx

import styled from "styled-components";
import getPets from "../hooks/getPets";
import { useSelection } from "../context/SelectionContext";
import { Gallery } from "../components/Gallery/Gallery";
import { usePagination } from "../hooks/usePaginate";
import InfiniteScroll from "../components/InfiniteScroll/InfiniteScroll";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px;
`;

const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
`;

const Input = styled.input`
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  flex: 1;
  min-width: 200px;
`;

type ButtonProps = {
  $active?: boolean;
};

const Button = styled.button<ButtonProps>`
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
  background: ${({ $active }) => ($active ? "#e6f0ff" : "white")};
  color: ${({ $active }) => ($active ? "#1a73e8" : "black")};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};
  &:hover {
    background: #f5f5f5;
  }
`;

const getFileSize = async (url: string): Promise<number> => {
  const res = await fetch(url, { method: "HEAD" });

  const size = res.headers.get("content-length");

  return size ? parseInt(size, 10) : 0;
};

const estimateTotalSize = async (pets): Promise<number> => {
  const sizes = await Promise.all(
    pets.map((p) => getFileSize(p.url))
  );

  const totalBytes = sizes.reduce((a, b) => a + b, 0);
  return totalBytes

};

export default function PetsPage() {
  const { query, setQuery, sort, setSort, pets, loading, error } = getPets();
  const {
    selectAll,
    clearSelection,
    updateDownloadSize,
  } = useSelection();

  const {
    setPage,
    paginatedData,
    hasMore,
  } = usePagination(pets, 4);

  if (loading) {
    return <Container>Loading pets...</Container>;
  }

  if (error) {
    return <Container>Failed to load pets.</Container>;
  }

  return (
    <div style={{ minHeight: "150vh" }}>
      <Toolbar>
        <Button
          $active={sort === "name-asc"}
          onClick={() => setSort("name-asc")}
        >
          A → Z
        </Button>

        <Button
          $active={sort === "name-desc"}
          onClick={() => setSort("name-desc")}
        >
          Z → A
        </Button>

        <Button
          $active={sort === "date-new"}
          onClick={() => setSort("date-new")}
        >
          Newest
        </Button>

        <Button
          $active={sort === "date-old"}
          onClick={() => setSort("date-old")}
        >
          Oldest
        </Button>
        <Input
          type="text"
          placeholder="Search dogs by name or description..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button
          onClick={async () => {
            const total = await estimateTotalSize(paginatedData);
            updateDownloadSize(total);
            selectAll(paginatedData.map((p) => p.id))
          }}
        >
          Select All
        </Button>

        <Button onClick={() => {
          updateDownloadSize(0)
          clearSelection()
        }}>
          Clear Selection
        </Button>
      </Toolbar>
      <InfiniteScroll
        endMessage={<p>Finished loading</p>}
        onLoadMore={() => {
          setPage((prev) => prev + 1);
        }}
        hasMore={hasMore}
      >
        <Gallery
          pets={paginatedData}
          loading={loading}
        />
      </InfiniteScroll>

    </div>
  );
}

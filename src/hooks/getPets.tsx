import { useEffect, useMemo, useState } from "react";

export type Pet = {
  id: string;
  title: string;
  description: string;
  url: string;
  created: string;
};

type SortKey = 'name-asc' | 'name-desc' | 'date-new' | 'date-old';

export default function usePets() {
  const [allPets, setAllPets] = useState<Pet[]>([]);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('name-asc');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://eulerity-hackathon.appspot.com/pets");
        if (!res.ok) throw new Error("Failed to fetch pets");

        const data: Pet[] = await res.json();

        const normalized: Pet[] = data.map((pet) => ({
          ...pet,
          id: `${pet.title}-${pet.created}`,
        }));

        setAllPets(normalized);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);
  const pets = useMemo(() => {
    const q = query.toLowerCase();
    return allPets
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        if (sort === "name-asc") return a.title.localeCompare(b.title);
        if (sort === "name-desc") return b.title.localeCompare(a.title);
        if (sort === "date-new")
          return +new Date(b.created) - +new Date(a.created);
        if (sort === "date-old")
          return +new Date(a.created) - +new Date(b.created);
        return 0;
      });
  }, [allPets, query, sort]);

  return { query, setQuery, sort, setSort, pets, loading, error };
}
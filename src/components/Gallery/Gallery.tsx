import styled from "styled-components";
import { PetCard } from "../PetCard/PetCard";
import { type Pet } from "../../hooks/getPets";

interface Props {
  pets: Pet[];
  loading?: boolean;
}

const Grid = styled.div`
  display: grid;
  gap: 16px;

  /* Mobile */
  grid-template-columns: 1fr;

  /* Tablet */
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  /* Desktop */
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const StateContainer = styled.div`
  padding: 40px;
  text-align: center;
  color: #666;
`;

const SkeletonCard = styled.div`
  height: 280px;
  border-radius: 12px;
  background: linear-gradient(
    90deg,
    #eee,
    #f5f5f5,
    #eee
  );
  background-size: 200% 100%;
  animation: shimmer 1.2s infinite;

  @keyframes shimmer {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }
`;

export const Gallery = ({ pets, loading }: Props) => {
  if (loading) {
    return (
      <Grid>
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </Grid>
    );
  }

  if (!pets || pets.length === 0) {
    return (
      <StateContainer>
        No pets found 🐾
      </StateContainer>
    );
  }

  return (
    <Grid>
      {pets.map((pet) => (
        <PetCard key={pet.id} pet={pet} />
      ))}
    </Grid>
  );
};

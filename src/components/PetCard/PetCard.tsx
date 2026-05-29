import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useSelection } from "../../context/SelectionContext";
import { type Pet } from "../../hooks/getPets";
interface Props {
  pet: Pet;
}

const Card = styled.div<{ $selected: boolean }>`
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid
    ${({ $selected }) => ($selected ? "#4f46e5" : "transparent")};
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  transition: transform 0.15s ease, border 0.15s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const Image = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
  display: block;
`;

const Content = styled.div`
  padding: 12px;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 1rem;
`;

const Description = styled.p`
  font-size: 0.85rem;
  color: #555;
  margin: 6px 0 0;
`;

const Meta = styled.div`
  margin-top: 8px;
  font-size: 0.75rem;
  color: #888;
`;

const Checkbox = styled.input`
  position: absolute;
  top: 10px;
  left: 10px;
  transform: scale(1.2);
`;

const Wrapper = styled.div`
  position: relative;
`;
const getFileSize = async (url: string, updateDownloadSize, estimatedDownloadSize: number, selected: boolean): Promise<number> => {
  const res = await fetch(url, { method: "HEAD" });

  const size = res.headers.get("content-length");
  if (selected) {
    updateDownloadSize(estimatedDownloadSize - (size ? parseInt(size, 10) : 0))
  } else {
    updateDownloadSize(estimatedDownloadSize + (size ? parseInt(size, 10) : 0))
  }

  return size ? parseInt(size, 10) : 0;
};

export const PetCard = ({ pet }: Props) => {
  const navigate = useNavigate();

  const {
    toggleSelection,
    isSelected,
    estimatedDownloadSize,
    updateDownloadSize
  } = useSelection();

  const selected = isSelected(pet.id);

  const handleCardClick = () => {
    navigate(`/pets/${pet.id}`, {
      state: { pet },
    });
  };

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevents navigation
    toggleSelection(pet.id);
    getFileSize(pet.url, updateDownloadSize, estimatedDownloadSize, selected)
  };

  return (
    <Wrapper>
      <Card
        $selected={selected}
        onClick={handleCardClick}
      >
        <Checkbox
          type="checkbox"
          checked={selected}
          onClick={handleCheckboxClick}
          readOnly
        />

        <Image src={pet.url} alt={pet.title} />

        <Content>
          <Title>{pet.title}</Title>
          <Description>{pet.description}</Description>
          <Meta>
            {new Date(pet.created).toLocaleDateString()}
          </Meta>
        </Content>
      </Card>
    </Wrapper>
  );
};

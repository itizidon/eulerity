import { useParams, useNavigate, useLocation } from "react-router-dom";
import styled from "styled-components";
import getPets from "../hooks/getPets";

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 24px;
`;

const Card = styled.div`
  border: 1px solid #eee;
  border-radius: 16px;
  overflow: hidden;
  background: white;
`;

const Image = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
`;

const Content = styled.div`
  padding: 16px;
`;

const Title = styled.h1`
  margin: 0 0 8px 0;
`;

const Description = styled.p`
  color: #555;
`;

const Meta = styled.div`
  font-size: 0.85rem;
  color: #888;
  margin-top: 12px;
`;

const Button = styled.button`
  margin-bottom: 16px;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;

  &:hover {
    background: #f5f5f5;
  }
`;

export default function PetDetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const pet = location.state?.pet;

  if (!pet) {
    return (
      <Container>
        <p>Pet not found 🐾</p>
        <Button onClick={() => navigate("/pets")}>
          Back to gallery
        </Button>
      </Container>
    );
  }

  return (
    <Container>
      <Button onClick={() => navigate("/pets")}>
        ← Back
      </Button>

      <Card>
        <Image src={pet.url} alt={pet.title} />

        <Content>
          <Title>{pet.title}</Title>
          <Description>{pet.description}</Description>

          <Meta>
            Created: {new Date(pet.created).toLocaleString()}
          </Meta>
        </Content>
      </Card>
    </Container>
  );
}
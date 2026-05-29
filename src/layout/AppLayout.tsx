import { Outlet, useNavigate, useLocation } from "react-router-dom";
import styled from "styled-components";
import { useSelection } from "../context/SelectionContext";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { useEffect, useState } from "react";

const Header = styled.header`
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  border-bottom: 1px solid #eee;
`;

const Left = styled.div`
  font-weight: 600;
  font-size: 18px;
`;

const Right = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const Button = styled.button<{ $active?: boolean }>`
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
  background: ${({ $active }) => ($active ? "#eee" : "white")};
  cursor: pointer;

  &:hover {
    background: #f5f5f5;
  }
`;

export const bytesToMB = (bytes: number) =>
    Number((bytes / (1024 * 1024)).toFixed(2));

export default function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedIds, estimatedDownloadSize } = useSelection();

  const [pets, setPets] = useState([]);

  useEffect(() => {
    const fetchPets = async () => {
      const res = await fetch("https://eulerity-hackathon.appspot.com/pets");
      const data = await res.json();

      const normalized = data.map((p: any) => ({
        id: `${p.title}-${p.created}`,
        ...p,
      }));

      setPets(normalized);
    };

    fetchPets();
  }, []);

    const downloadPetsAsZip = async () => {
    const zip = new JSZip();
  
    const folder = zip.folder("pets");
  
    if (!folder) return;
  
    await Promise.all(
      pets.map(async (pet) => {
        const res = await fetch(pet.url);
        const blob = await res.blob();
  
        folder.file(`${pet.title}.jpg`, blob);
      })
    );
  
    const content = await zip.generateAsync({ type: "blob" });
  
    saveAs(content, "selected-pets.zip");
  };

  return (
    <>
      <Header>
        <Left>Eulerity</Left>

        <Right>
          <Button
            $active={location.pathname === "/pets"}
            onClick={() => navigate("/pets")}
          >
            Pets
          </Button>

          <Button
            $active={location.pathname === "/about"}
            onClick={() => navigate("/about")}
          >
            About Me
          </Button>

          <Button
            onClick={downloadPetsAsZip}
            disabled={selectedIds.length === 0}
            title={
              selectedIds.length === 0
                ? "Select pets to download"
                : "Download selected pets"
            }
          >
            Download ({selectedIds.length}) {bytesToMB(estimatedDownloadSize)}mb
          </Button>
        </Right>
      </Header>

      <Outlet />
    </>
  );
}
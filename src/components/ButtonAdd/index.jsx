import React from "react";
import { MdAdd, MdOutlineFileDownload } from 'react-icons/md';
import { ButtonArea, AddButton, ExportButton } from './style'; // Ajuste o caminho conforme necessário

const ButtonAdd = ({ adicionar, exportar, onClick, btnExport }) => {
  return (
    <ButtonArea>
      {adicionar && (
        <AddButton type="button" onClick={onClick}>
          <MdAdd size={18} color="#fff" />
          <span>{adicionar}</span>
        </AddButton>
      )}
      {exportar && (
        <ExportButton type="button" onClick={btnExport}>
          <MdOutlineFileDownload size={18} />
          <span>{exportar}</span>
        </ExportButton>
      )}
    </ButtonArea>
  );
};

export default ButtonAdd;

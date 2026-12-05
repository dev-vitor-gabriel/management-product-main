import styled from "styled-components";

export const Button = styled.button`
  background-color: var(--primary-bg-color);
  margin: 10px;
  color: white;
  padding: 10px;
  border: none;
  border-radius: 3px;
  cursor: pointer;
`;

export const ButtonClose = styled.button`
  background-color: var(--home-color);
  margin-top: 10px;
  color: var(--gray-dark);
  padding: 10px;
  border: none;
  border-radius: 3px;
  cursor: pointer;
`;

export const ButtonArea = styled.div`
  display: flex;
  gap: 10px;
`;

export const AddButton = styled.button`
  background-color: var(--primary-bg-color);
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 8px 16px rgba(124, 58, 237, 0.18);

  &:hover {
    background-color: var(--primary-bg-hover);
  }
`;

export const ExportButton = styled.button`
  background-color: #fff;
  color: var(--text);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;

  svg {
    color: var(--text);
  }

  &:hover {
    background-color: #f6f3ff;
    border-color: #ddd6fe;
  }
`;
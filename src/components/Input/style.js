import styled from "styled-components";


export const BoxInput = styled.div`
  display: flex;
  flex-direction: row;
  & span{
    position: relative;
    margin-top: 5px;
    left: 32px;
  }
`;
export const InputForm = styled.input`
  padding: 8px 12px;
  padding-left: ${props=> props?.alignright ?? false ? "36px" : "12px"};
  height: 40px;
  border: 1px solid ${props => props.error ? "#f00" : "#e4e7f0"};
  border-radius: 10px;
  background: #fff;
  width: 100%;
  font-size: 14px;

  &:focus {
    border-color: #c4b5fd;
    box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.12);
  }

  text-align: ${props=> props?.alignright ?? false ? "right" : "left"};
`;
export const InputError = styled.span`
  color: #a00;
  font-size: 0.8rem;
  margin-top: -8px;
  margin-left: 8px;
`;

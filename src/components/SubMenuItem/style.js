import styled from "styled-components";

export const Container = styled.div``;

export const MenuItem = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 2px 12px 2px 34px;
    padding: 8px 12px;
    border-radius: 10px;
    cursor: pointer;
    color: ${(props) => (props.$active ? "#fff" : "#b7b0d4")};
    background: ${(props) => (props.$active ? "rgba(124, 58, 237, 0.28)" : "transparent")};
    box-shadow: ${(props) => (props.$active ? "inset 0 0 0 1px rgba(167, 139, 250, 0.25)" : "none")};
    transition: background 0.15s ease, color 0.15s ease;

    svg {
        color: inherit;
        flex-shrink: 0;
    }
    span {
        color: inherit;
        font-size: 13.5px;
        font-weight: 500;
    }

    &:hover {
        background: ${(props) => (props.$active ? "rgba(124, 58, 237, 0.34)" : "rgba(255, 255, 255, 0.07)")};
        color: #fff;
    }
`;

export const Space4 = styled.span`
    margin: 0 4px;
`;

import styled from "styled-components";

export const Container = styled.div`
    .submenu-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
        margin: 2px 12px 2px 20px;
        padding: 8px 12px;
        border-radius: 10px;
        color: #b7b0d4;
        transition: background 0.15s ease, color 0.15s ease;

        svg {
            color: inherit;
        }
    }

    .submenu-item:hover,
    .submenu-item.active {
        background: rgba(255, 255, 255, 0.06);
        color: #fff;
    }
`;

export const MenuTitle = styled.h3`
    font-size: 13.5px;
    font-weight: 600;
    color: inherit;
`;

export const MenuItem = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 2px 12px 2px 20px;
    padding: 8px 12px 8px 16px;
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

export const FlexRowStart = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: start;
    align-items: center;
    gap: 8px;
    min-width: 0;
`;

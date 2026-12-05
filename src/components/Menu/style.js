import styled from "styled-components";

export const Container = styled.div`
    & + & {
        margin-top: 4px;
    }

    .menu-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
        margin: 2px 12px;
        padding: 10px 12px;
        border-radius: 10px;
        color: #c4bddb;
        transition: background 0.15s ease, color 0.15s ease;

        svg {
            color: inherit;
            flex-shrink: 0;
        }
    }

    .menu-item:hover,
    .menu-item.active {
        background: rgba(255, 255, 255, 0.07);
        color: #fff;
    }

    .menu-item.active {
        background: rgba(124, 58, 237, 0.28);
        box-shadow: inset 0 0 0 1px rgba(167, 139, 250, 0.25);
    }
`;

export const MenuTitle = styled.h3`
    font-size: 14px;
    font-weight: 600;
    color: inherit;
    letter-spacing: -0.01em;

    svg {
        padding-top: 2px;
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
    gap: 10px;
    min-width: 0;
`;

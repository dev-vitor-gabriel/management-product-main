import styled from "styled-components";

export const Container = styled.div`
    min-height: 100vh;
    background: var(--home-color);
`;

export const ContentPage = styled.main`
    position: absolute;
    top: var(--topbar-height);
    left: var(--sidebar-width);
    right: 0;
    bottom: 0;
    overflow: auto;
    background: var(--home-color);
    padding: 8px 28px 36px;
`;

import styled from 'styled-components';

export const Aside = styled.aside`
    width: var(--sidebar-width);
    height: 100vh;
    background: var(--sidebar-bg);
    color: #ece9f8;
    display: flex;
    flex-direction: column;

    position: fixed;
    z-index: 99;
    top: 0;
    left: 0;
`;

export const Logo = styled.div`
    height: var(--topbar-height);
    display: flex;
    align-items: center;
    padding: 0 22px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    flex-shrink: 0;

    img {
        width: 188px;
        height: 44px;
        object-fit: cover;
        object-position: center;
    }
`;

export const Nav = styled.nav`
    padding: 16px 0 24px;
    flex: 1;
    overflow-y: auto;

    &::-webkit-scrollbar {
        width: 8px;
    }
    &::-webkit-scrollbar-track {
        background: transparent;
    }
    &::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.16);
        border-radius: 10px;
    }
`;

export const NavSubMenu = styled.div`
    & + & {
        margin-top: 25px;
    }
`;

export const NavTitle = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 30px;
    margin-bottom: 10px;
    cursor: pointer;

    h3 {
        font-size: 13px;
        font-weight: 600;
        color: #c4bddb;
    }
`;

export const NavItem = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 2px 12px;
    padding: 9px 12px;
    border-radius: 10px;
    cursor: pointer;
    color: #c4bddb;
    transition: background 0.15s ease, color 0.15s ease;

    svg {
        color: inherit;
    }
    span {
        color: inherit;
        font-size: 14px;
        font-weight: 500;
    }

    &:hover {
        background: rgba(255, 255, 255, 0.07);
        color: #fff;
    }
`;

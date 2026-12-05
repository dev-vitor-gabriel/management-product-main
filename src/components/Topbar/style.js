import styled from 'styled-components';

export const Header = styled.header`
    background-color: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(12px);
    display: flex;
    align-items: center;
    justify-content: space-between;

    height: var(--topbar-height);
    padding: 0 28px;
    border-bottom: 1px solid var(--border-color);

    position: fixed;
    z-index: 98;
    top: 0;
    left: var(--sidebar-width);
    right: 0;
`;

export const Profile = styled.button`
    border: 1px solid var(--border-color);
    background: #fff;
    border-radius: 999px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 4px 12px 4px 4px;
    color: var(--text);
    box-shadow: var(--shadow-sm);

    img {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        object-fit: cover;
        background: #efeafc;
    }

    .name {
        font-size: 13.5px;
        font-weight: 600;
        max-width: 140px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
`;

export const Menu = styled.div`
    position: relative;
`;

export const DropdownProfile = styled.div`
    position: absolute;
    top: 52px;
    right: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;

    width: 230px;
    background: var(--white);
    border: 1px solid var(--border-color);
    border-radius: 14px;
    box-shadow: var(--shadow-md);

    .box-profile-info {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        padding: 14px 16px 12px;
        gap: 2px;
    }

    .box-profile-info h5 {
        font-size: 14px;
        font-weight: 700;
    }

    .box-profile-info span {
        color: var(--text-muted);
        font-size: 12px;
        font-weight: 500;
    }

    a, button.menu-action {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        text-align: left;
        color: var(--text);
        padding: 12px 16px;
        border: none;
        border-top: 1px solid var(--border-color);
        background: transparent;
        font-size: 13.5px;
        font-weight: 500;
    }

    a:hover, button.menu-action:hover {
        background: #f6f3ff;
    }

    button.logout {
        color: #b42318;
    }
`;

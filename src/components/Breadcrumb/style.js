import styled from "styled-components";

export const BreadMenu = styled.div`
    margin-top: 2px;

    ul {
        display: flex;
        align-items: center;
    }

    li + li::before {
        display: inline-block;
        color: #c5cad6;
        content: "/";
        margin: 0px 8px;
    }

    li:last-child a {
        color: var(--primary-bg-color);
        font-weight: 600;
    }

    a {
        color: var(--text-muted);
        font-size: 13px;
        font-weight: 500;
    }
`;

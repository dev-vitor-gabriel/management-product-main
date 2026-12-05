import styled from 'styled-components';

export const LoginPage = styled.div`
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    background: #fff;

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
    }
`;

export const BrandPanel = styled.section`
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 48px 56px;
    color: #fff;
    background:
        radial-gradient(circle at 15% 20%, rgba(255, 255, 255, 0.18), transparent 32%),
        radial-gradient(circle at 85% 80%, rgba(196, 181, 253, 0.35), transparent 28%),
        linear-gradient(160deg, #5b21b6 0%, #7c3aed 48%, #4c1d95 100%);

    @media (max-width: 900px) {
        min-height: 240px;
        padding: 32px 24px;
    }
`;

export const BrandMark = styled.img`
    height: 52px;
    width: 230px;
    object-fit: cover;
    object-position: center;
    align-self: flex-start;
`;

export const BrandCopy = styled.div`
    max-width: 460px;

    h1 {
        margin-top: 28px;
        font-size: 42px;
        line-height: 1.12;
        letter-spacing: -0.04em;
        font-weight: 700;
    }

    p {
        margin-top: 16px;
        font-size: 16px;
        line-height: 1.6;
        color: rgba(255, 255, 255, 0.82);
    }

    @media (max-width: 900px) {
        h1 {
            font-size: 30px;
            margin-top: 18px;
        }
    }
`;

export const BrandFoot = styled.span`
    font-size: 13px;
    color: rgba(255, 255, 255, 0.7);
`;

export const FormPanel = styled.section`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 24px;
    background: #f7f6fb;
`;

export const ContainerLogin = styled.div`
    width: min(420px, 100%);
    background: #fff;
    border: 1px solid var(--border-color);
    border-radius: 20px;
    padding: 36px 32px 28px;
    box-shadow: var(--shadow-md);
`;

export const Form = styled.form``;

export const FormTitle = styled.span`
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.2;
    display: block;
    color: var(--text);
`;

export const FormHint = styled.p`
    margin: 8px 0 28px;
    color: var(--text-muted);
    font-size: 14px;
`;

export const Input = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 14px;
    height: 48px;
    border-radius: 12px;
    border: 1px solid #e4e7f0;
    background: #fbfbfe;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;

    & + & {
        margin-top: 12px;
    }

    &:focus-within {
        border-color: #c4b5fd;
        box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.12);
        background: #fff;
    }

    svg {
        flex-shrink: 0;
    }

    input {
        border: 0;
        background: transparent;
        width: 100%;
        height: 100%;
        font-size: 15px;
        color: var(--text);
    }

    input::placeholder {
        color: #94a3b8;
    }
`;

export const BoxLink = styled.div`
    margin-top: 12px;
    text-align: ${props => props.textalign ? props.textalign : 'center'};
    font-size: 13.5px;

    a {
        font-weight: 600;
        color: var(--primary-bg-color);
    }
`;

export const Button = styled.button`
    margin-top: 18px;
    font-size: 15px;
    font-weight: 700;
    width: 100%;
    border: 0;
    background: var(--primary-bg-color);
    border-radius: 12px;
    height: 48px;
    color: #fff;
    box-shadow: 0 8px 18px rgba(124, 58, 237, 0.28);

    &:hover {
        background: var(--primary-bg-hover);
    }
`;

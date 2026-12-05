import styled from 'styled-components';

export const Container = styled.div``;

export const WelcomeTitle = styled.h1`
    display: flex;
    margin-top: 64px;
    justify-content: center;
    color: var(--primary);
    font-size: 3rem;
`;

export const DashboardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 8px 0 12px;
`;

export const SectionLabel = styled.p`
  color: var(--text-muted);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

export const CardsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const Card = styled.div`
  background: #fff;
  padding: 18px 18px 16px;
  border-radius: 16px;
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
  text-align: left;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: ${(props) => props.$accent || "var(--primary)"};
  }

  h3 {
    font-size: 13px;
    font-weight: 600;
    color: var(--text-muted);
  }

  p {
    margin-top: 10px;
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.04em;
    color: var(--text);
  }
`;

export const ChartContainer = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 16px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`;

export const ChartWrapper = styled.div`
  padding: 18px 18px 8px;
  background: #fff;
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
  border-radius: 16px;
  min-width: 0;
`;

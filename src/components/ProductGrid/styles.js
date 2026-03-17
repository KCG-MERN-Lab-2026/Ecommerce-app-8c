import styled from 'styled-components';
import colors from '../../assets/styles/variables/colors';

export const Container = styled.section`
  padding: 3rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
`;

export const Title = styled.h2`
  font-size: 2rem;
  color: ${colors.primary.dark};
  margin-bottom: 2rem;
  text-align: center;
  letter-spacing: 2px;
  text-transform: uppercase;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;

  @media (min-width: 1200px) {
    grid-template-columns: repeat(4, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;
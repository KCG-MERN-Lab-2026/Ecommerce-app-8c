import styled from 'styled-components';
import colors from '../../assets/styles/variables/colors';

export const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

export const Title = styled.h1`
  font-size: clamp(1.5rem, 4vw, 2rem);
  color: ${colors.primary.dark};
  margin-bottom: 2rem;
  text-align: center;
  letter-spacing: 1px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-weight: 600;
`;

export const Content = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 4px 8px rgba(0, 0, 0, 0.05);
`;

export const Section = styled.section`
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid ${colors.secondary.light};

  &:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
  }

  h3 {
    font-size: clamp(1.125rem, 2.5vw, 1.25rem);
    color: ${colors.primary.main};
    margin-bottom: 0.75rem;
    letter-spacing: 1px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    font-weight: 600;
  }

  p {
    color: ${colors.text.dark.medium};
    line-height: 1.7;
    font-size: clamp(0.875rem, 1.5vw, 1rem);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  }

  a {
    color: ${colors.primary.main};
    text-decoration: underline;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;

    &:hover {
      color: ${colors.primary.dark};
    }
  }
`;
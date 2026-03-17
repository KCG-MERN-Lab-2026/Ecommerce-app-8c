import styled from 'styled-components';
import colors from '../../assets/styles/variables/colors';

export const Container = styled.div``;

export const Hero = styled.section`
  background: linear-gradient(135deg, ${colors.secondary.light} 0%, ${colors.bgColor} 100%);
  padding: 6rem 2rem;
  text-align: center;
`;

export const HeroTitle = styled.h1`
  font-size: clamp(2rem, 5vw, 3.5rem);
  color: ${colors.primary.dark};
  margin-bottom: 1rem;
  letter-spacing: 1px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-weight: 600;
`;

export const HeroSubtitle = styled.p`
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: ${colors.text.dark.medium};
  max-width: 600px;
  margin: 0 auto 2rem;
  line-height: 1.7;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;

export const HeroButton = styled.button`
  background: ${colors.primary.main};
  color: white;
  border: none;
  padding: 1rem 2.5rem;
  font-size: clamp(0.875rem, 1.5vw, 1rem);
  letter-spacing: 1px;
  text-transform: uppercase;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-weight: 500;

  &:hover {
    background: ${colors.primary.dark};
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(75, 46, 43, 0.2);
  }
`;

export const FeaturedSection = styled.section`
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

export const SectionTitle = styled.h2`
  font-size: clamp(1.5rem, 4vw, 2rem);
  color: ${colors.primary.dark};
  margin-bottom: 2rem;
  text-align: center;
  letter-spacing: 1px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-weight: 600;
`;

export const FeaturedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

export const FeaturedItem = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 4px 8px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12), 0 12px 24px rgba(0, 0, 0, 0.08);
  }
`;

export const FeaturedImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

export const FeaturedInfo = styled.div`
  padding: 1.25rem;

  .category {
    font-size: clamp(0.625rem, 1vw, 0.75rem);
    color: ${colors.primary.light};
    text-transform: uppercase;
    letter-spacing: 1.5px;
    font-weight: 600;
    display: block;
    margin-bottom: 0.5rem;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  }

  h3 {
    font-size: clamp(0.875rem, 1.5vw, 1rem);
    color: ${colors.text.dark.very};
    margin-bottom: 0.5rem;
    font-weight: 500;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  }

  p {
    font-size: clamp(1rem, 2vw, 1.1rem);
    color: ${colors.primary.main};
    font-weight: 600;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  }
`;

export const CTASection = styled.section`
  background: ${colors.primary.dark};
  color: white;
  text-align: center;
  padding: 5rem 2rem;

  h3 {
    font-size: clamp(1.5rem, 4vw, 1.75rem);
    margin-bottom: 0.5rem;
    letter-spacing: 1px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    font-weight: 600;
  }

  p {
    opacity: 0.8;
    margin-bottom: 1.5rem;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  }

  button {
    background: white;
    color: ${colors.primary.dark};
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    font-weight: 500;

    &:hover {
      background: ${colors.secondary.light};
    }
  }
`;
import styled from 'styled-components';
import colors from '../../assets/styles/variables/colors';

export const Container = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 4px 8px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12), 0 12px 24px rgba(0, 0, 0, 0.08);
  }
`;

export const ImageContainer = styled.div`
  position: relative;
  overflow: hidden;
  aspect-ratio: 1;
  background: ${colors.secondary.light};
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease, filter 0.3s ease;

  ${Container}:hover & {
    transform: scale(1.05);
    filter: brightness(1.1);
  }
`;

export const Button = styled.button`
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  opacity: 0;
  background: ${colors.primary.main};
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  font-size: clamp(0.75rem, 1.5vw, 0.875rem);
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: all 0.3s ease;
  cursor: pointer;
  z-index: 10;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;

  ${Container}:hover & {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }

  &:hover {
    background: ${colors.primary.dark};
    transform: translateX(-50%) translateY(-2px);
  }
`;

export const Info = styled.div`
  padding: 1.25rem;
`;

export const Category = styled.span`
  font-size: clamp(0.625rem, 1vw, 0.75rem);
  color: ${colors.primary.light};
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 600;
  display: block;
  margin-bottom: 0.5rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;

export const Name = styled.h3`
  font-size: clamp(1rem, 2vw, 1.1rem);
  color: ${colors.text.dark.very};
  margin-bottom: 0.5rem;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.4;
`;

export const Description = styled.p`
  font-size: clamp(0.75rem, 1.5vw, 0.875rem);
  color: ${colors.text.dark.little};
  line-height: 1.6;
  margin-bottom: 0.75rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;

export const Price = styled.div`
  font-size: clamp(1rem, 2vw, 1.125rem);
  font-weight: 600;
  color: ${colors.primary.main};
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import colors from '../../assets/styles/variables/colors';

export const Container = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: ${colors.bgColor};
  border-bottom: 2px solid ${colors.primary.light};
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 10px rgba(75, 46, 43, 0.1);
`;

export const Logo = styled.h1`
  font-size: clamp(1.25rem, 3vw, 1.5rem);
  font-weight: 600;
  color: ${colors.primary.dark};
  letter-spacing: 0.5px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  transition: color 0.2s ease, transform 0.2s ease;
  
  &:hover {
    color: ${colors.primary.main};
    transform: translateY(-1px);
  }
`;

export const Nav = styled.nav`
  display: flex;
  gap: 2rem;

  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

export const NavItem = styled(Link)`
  font-size: clamp(0.875rem, 1.5vw, 1rem);
  color: ${props => props.active ? colors.primary.main : colors.text.dark.medium};
  padding: 0.5rem 0;
  position: relative;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-weight: 500;
  transition: color 0.2s ease, transform 0.2s ease;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: ${props => props.active ? '100%' : '0'};
    height: 2px;
    background: ${colors.primary.light};
    transition: width 0.2s ease;
  }

  &:hover::after {
    width: 100%;
  }

  &:hover {
    color: ${colors.primary.main};
    transform: translateY(-1px);
  }
`;

export const CartIcon = styled.div`
  position: relative;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${colors.primary.dark};
  transition: color 0.2s ease;
  
  svg {
    width: 100%;
    height: 100%;
  }

  &:hover {
    color: ${colors.primary.main};
  }

  .count {
    position: absolute;
    top: -4px;
    right: -4px;
    background: ${colors.primary.light};
    color: white;
    font-size: 0.7rem;
    font-weight: bold;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;
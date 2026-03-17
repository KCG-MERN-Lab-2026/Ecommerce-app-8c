import styled from 'styled-components';
import { Link } from 'react-router-dom';
import colors from '../../assets/styles/variables/colors';

export const Container = styled.div`
  max-width: 900px;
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

export const EmptyCart = styled.div`
  text-align: center;
  padding: 4rem 2rem;
`;

export const EmptyMessage = styled.p`
  font-size: clamp(1rem, 2vw, 1.2rem);
  color: ${colors.text.dark.little};
  margin-bottom: 1.5rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;

export const ContinueShopping = styled(Link)`
  display: inline-block;
  color: ${colors.primary.main};
  font-weight: 500;
  padding: 0.75rem 1.5rem;
  border: 2px solid ${colors.primary.light};
  border-radius: 4px;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;

  &:hover {
    background: ${colors.primary.light};
    color: white;
  }
`;

export const CartItems = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 2rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 4px 8px rgba(0, 0, 0, 0.05);
`;

export const CartItem = styled.div`
  display: flex;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid ${colors.secondary.light};
  gap: 1rem;

  &:last-child {
    border-bottom: none;
  }
`;

export const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
`;

export const ItemInfo = styled.div`
  flex: 1;
`;

export const ItemName = styled.h3`
  font-size: clamp(0.875rem, 1.5vw, 1rem);
  color: ${colors.text.dark.very};
  margin-bottom: 0.25rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;

export const ItemPrice = styled.div`
  font-size: clamp(0.875rem, 1.5vw, 1rem);
  color: ${colors.primary.main};
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;

export const Quantity = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;

  span {
    font-weight: 500;
    min-width: 30px;
    text-align: center;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  }
`;

export const QuantityBtn = styled.button`
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${colors.bgColor};
  border: 1px solid ${colors.primary.light};
  border-radius: 4px;
  font-size: 1.2rem;
  color: ${colors.primary.dark};
  transition: all 0.2s ease;

  &:hover {
    background: ${colors.primary.light};
    color: white;
  }
`;

export const RemoveBtn = styled.button`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  font-size: 1.5rem;
  color: ${colors.text.dark.little};
  transition: color 0.2s ease;

  &:hover {
    color: ${colors.auxiliar.danger};
  }
`;

export const Summary = styled.div`
  text-align: right;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(75, 46, 43, 0.1);
`;

export const Total = styled.div`
  font-size: clamp(1.125rem, 2.5vw, 1.25rem);
  color: ${colors.text.dark.medium};
  margin-bottom: 1.5rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;

  strong {
    color: ${colors.primary.dark};
  }
`;

export const CheckoutBtn = styled.button`
  display: inline-block;
  background: ${colors.primary.main};
  color: white;
  border: none;
  padding: 1rem 2rem;
  font-size: clamp(0.875rem, 1.5vw, 1rem);
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;

  &:hover {
    background: ${colors.primary.dark};
    transform: translateY(-2px);
  }
`;
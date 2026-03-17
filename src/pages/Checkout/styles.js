import styled from 'styled-components';
import colors from '../../assets/styles/variables/colors';

export const Container = styled.div`
  max-width: 1000px;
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

export const CheckoutForm = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const FormSection = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(75, 46, 43, 0.1);
`;

export const SectionTitle = styled.h3`
  font-size: clamp(0.875rem, 1.5vw, 1rem);
  color: ${colors.primary.dark};
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid ${colors.primary.light};
  letter-spacing: 1px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-weight: 600;
`;

export const InputGroup = styled.div`
  margin-bottom: 1rem;
`;

export const Label = styled.label`
  display: block;
  font-size: clamp(0.75rem, 1.5vw, 0.875rem);
  color: ${colors.text.dark.medium};
  margin-bottom: 0.25rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid ${colors.secondary.light};
  border-radius: 4px;
  font-size: clamp(0.875rem, 1.5vw, 1rem);
  transition: border-color 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;

  &:focus {
    border-color: ${colors.primary.light};
    outline: none;
    box-shadow: 0 0 0 2px rgba(192, 133, 82, 0.1);
  }

  &::placeholder {
    color: ${colors.text.dark.little};
  }
`;

export const OrderSummary = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(75, 46, 43, 0.1);
  height: fit-content;
  position: sticky;
  top: 100px;
`;

export const SummaryItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  color: ${colors.text.dark.medium};
  font-size: clamp(0.8rem, 1.5vw, 0.9rem);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;

export const Total = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 1rem 0;
  margin-top: 0.5rem;
  border-top: 2px solid ${colors.primary.light};
  font-size: clamp(1.125rem, 2.5vw, 1.25rem);
  font-weight: 600;
  color: ${colors.primary.dark};
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;

export const SubmitBtn = styled.button`
  width: 100%;
  background: ${colors.primary.main};
  color: white;
  border: none;
  padding: 1rem;
  font-size: clamp(0.875rem, 1.5vw, 1rem);
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 1rem;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;

  &:hover:not(:disabled) {
    background: ${colors.primary.dark};
    transform: translateY(-2px);
  }

  &:disabled {
    background: ${colors.text.dark.little};
    cursor: not-allowed;
  }
`;

export const SuccessMessage = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 4px 8px rgba(0, 0, 0, 0.05);

  h2 {
    color: ${colors.auxiliar.success};
    font-size: clamp(1.5rem, 4vw, 2rem);
    margin-bottom: 1rem;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    font-weight: 600;
  }

  p {
    color: ${colors.text.dark.medium};
    margin-bottom: 0.5rem;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  }

  a {
    display: inline-block;
    margin-top: 1.5rem;
    color: ${colors.primary.main};
    padding: 0.75rem 1.5rem;
    border: 2px solid ${colors.primary.light};
    border-radius: 4px;
    transition: all 0.2s ease;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    font-weight: 500;

    &:hover {
      background: ${colors.primary.light};
      color: white;
    }
  }
`;

export const LoadingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 248, 240, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(1.25rem, 3vw, 1.5rem);
  color: ${colors.primary.main};
  z-index: 1000;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;

export const ErrorMessage = styled.div`
  background: ${colors.auxiliar.danger};
  color: white;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
  text-align: center;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;
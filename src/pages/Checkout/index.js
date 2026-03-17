import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Title,
  CheckoutForm,
  FormSection,
  SectionTitle,
  InputGroup,
  Input,
  Label,
  OrderSummary,
  SummaryItem,
  Total,
  SubmitBtn,
  SuccessMessage,
  LoadingOverlay,
  ErrorMessage
} from './styles';

const CheckoutPage = ({ cart, onClearCart }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [error, setError] = useState('');
  
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock validation
    if (!formData.firstName || !formData.email || !formData.address) {
      setError('Please fill in all required fields');
      setIsSubmitting(false);
      return;
    }

    if (cart.length === 0) {
      setError('Your cart is empty');
      setIsSubmitting(false);
      return;
    }

    // Success!
    setIsSubmitting(false);
    setOrderComplete(true);
    onClearCart();
  };

  if (orderComplete) {
    return (
      <Container>
        <SuccessMessage>
          <h2>Order Confirmed!</h2>
          <p>Thank you for your purchase. Your order has been placed successfully.</p>
          <p>Order number: #ORD-{Math.floor(Math.random() * 100000)}</p>
          <Link to="/shop">Continue Shopping</Link>
        </SuccessMessage>
      </Container>
    );
  }

  return (
    <Container>
      <Title>Checkout</Title>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      <CheckoutForm onSubmit={handleSubmit}>
        <FormSection>
          <SectionTitle>Shipping Information</SectionTitle>
          <InputGroup>
            <Label htmlFor="firstName">First Name *</Label>
            <Input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              required
            />
          </InputGroup>
          <InputGroup>
            <Label htmlFor="lastName">Last Name</Label>
            <Input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
            />
          </InputGroup>
          <InputGroup>
            <Label htmlFor="email">Email *</Label>
            <Input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </InputGroup>
          <InputGroup>
            <Label htmlFor="address">Address *</Label>
            <Input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              required
            />
          </InputGroup>
          <InputGroup>
            <Label htmlFor="city">City *</Label>
            <Input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              required
            />
          </InputGroup>
          <InputGroup>
            <Label htmlFor="zipCode">ZIP Code</Label>
            <Input
              type="text"
              id="zipCode"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleInputChange}
            />
          </InputGroup>
        </FormSection>

        <FormSection>
          <SectionTitle>Payment Information</SectionTitle>
          <InputGroup>
            <Label htmlFor="cardNumber">Card Number *</Label>
            <Input
              type="text"
              id="cardNumber"
              name="cardNumber"
              placeholder="1234 5678 9012 3456"
              value={formData.cardNumber}
              onChange={handleInputChange}
              required
            />
          </InputGroup>
          <InputGroup>
            <Label htmlFor="expiryDate">Expiry Date *</Label>
            <Input
              type="text"
              id="expiryDate"
              name="expiryDate"
              placeholder="MM/YY"
              value={formData.expiryDate}
              onChange={handleInputChange}
              required
            />
          </InputGroup>
          <InputGroup>
            <Label htmlFor="cvv">CVV *</Label>
            <Input
              type="text"
              id="cvv"
              name="cvv"
              placeholder="123"
              value={formData.cvv}
              onChange={handleInputChange}
              required
            />
          </InputGroup>
        </FormSection>

        <OrderSummary>
          <SectionTitle>Order Summary</SectionTitle>
          {cart.map(item => (
            <SummaryItem key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </SummaryItem>
          ))}
          <Total>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </Total>
          
          <SubmitBtn type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Processing...' : 'Place Order'}
          </SubmitBtn>
          
          <Link to="/cart" style={{ display: 'block', marginTop: '1rem', textAlign: 'center' }}>
            ← Back to Cart
          </Link>
        </OrderSummary>
      </CheckoutForm>

      {isSubmitting && <LoadingOverlay>Processing your order...</LoadingOverlay>}
    </Container>
  );
};

export default CheckoutPage;
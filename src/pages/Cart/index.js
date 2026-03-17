import React from 'react';
import {
  Container,
  Title,
  CartItems,
  CartItem,
  ItemImage,
  ItemInfo,
  ItemName,
  ItemPrice,
  Quantity,
  QuantityBtn,
  RemoveBtn,
  Total,
  CheckoutBtn,
  EmptyCart,
  EmptyMessage,
  ContinueShopping,
  Summary
} from './styles';

const CartPage = ({ cart, onUpdateQuantity, onRemoveFromCart, onCheckout }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <Container>
        <EmptyCart>
          <Title>Your Cart</Title>
          <EmptyMessage>Your cart is empty</EmptyMessage>
          <ContinueShopping to="/shop">Continue Shopping</ContinueShopping>
        </EmptyCart>
      </Container>
    );
  }

  return (
    <Container>
      <Title>Your Cart</Title>
      
      <CartItems>
        {cart.map(item => (
          <CartItem key={item.id}>
            <ItemImage src={item.image} alt={item.name} />
            <ItemInfo>
              <ItemName>{item.name}</ItemName>
              <ItemPrice>${item.price.toFixed(2)}</ItemPrice>
              <Quantity>
                <QuantityBtn onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>
                  −
                </QuantityBtn>
                <span>{item.quantity}</span>
                <QuantityBtn onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>
                  +
                </QuantityBtn>
              </Quantity>
            </ItemInfo>
            <RemoveBtn onClick={() => onRemoveFromCart(item.id)}>×</RemoveBtn>
          </CartItem>
        ))}
      </CartItems>

      <Summary>
        <Total>
          Total: <strong>${total.toFixed(2)}</strong>
        </Total>
        <CheckoutBtn onClick={onCheckout}>
          Proceed to Checkout
        </CheckoutBtn>
        <ContinueShopping to="/shop">← Continue Shopping</ContinueShopping>
      </Summary>
    </Container>
  );
};

export default CartPage;
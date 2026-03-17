import React from 'react';
import { Container, ImageContainer, Image, Info, Category, Name, Price, Button, Description } from './styles';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <Container>
      <ImageContainer>
        <Image src={product.image} alt={product.name} />
        <Button onClick={() => onAddToCart(product)}>
          Add to Cart
        </Button>
      </ImageContainer>
      <Info>
        <Category>{product.category}</Category>
        <Name>{product.name}</Name>
        <Description>{product.description}</Description>
        <Price>${product.price.toFixed(2)}</Price>
      </Info>
    </Container>
  );
};

export default ProductCard;
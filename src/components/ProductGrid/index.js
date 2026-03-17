import React from 'react';
import { Container, Grid, Title } from './styles';
import ProductCard from '../ProductCard';

const ProductGrid = ({ products, onAddToCart, title = 'Our Collection' }) => {
  return (
    <Container>
      <Title>{title}</Title>
      <Grid>
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </Grid>
    </Container>
  );
};

export default ProductGrid;
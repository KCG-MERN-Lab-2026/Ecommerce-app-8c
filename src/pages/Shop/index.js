import React from 'react';
import { Container } from './styles';
import ProductGrid from '../../components/ProductGrid';

const ShopPage = ({ products, onAddToCart }) => {
  return (
    <Container>
      <ProductGrid 
        products={products} 
        onAddToCart={onAddToCart}
        title="Our Collection"
      />
    </Container>
  );
};

export default ShopPage;
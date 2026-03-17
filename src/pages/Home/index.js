import React from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Hero,
  HeroTitle,
  HeroSubtitle,
  HeroButton,
  FeaturedSection,
  SectionTitle,
  FeaturedGrid,
  FeaturedItem,
  FeaturedImage,
  FeaturedInfo,
  CTASection
} from './styles';

const HomePage = ({ products }) => {
  const featuredProducts = products.slice(0, 4);

  return (
    <Container>
      <Hero>
        <HeroTitle>Handcrafted with Love</HeroTitle>
        <HeroSubtitle>
          Discover unique artisan pieces that bring warmth and character to your home.
        </HeroSubtitle>
        <Link to="/shop">
          <HeroButton>Shop Collection</HeroButton>
        </Link>
      </Hero>

      <FeaturedSection>
        <SectionTitle>Featured Pieces</SectionTitle>
        <FeaturedGrid>
          {featuredProducts.map(product => (
            <FeaturedItem key={product.id}>
              <FeaturedImage src={product.image} alt={product.name} />
              <FeaturedInfo>
                <span className="category">{product.category}</span>
                <h3>{product.name}</h3>
                <p>${product.price.toFixed(2)}</p>
              </FeaturedInfo>
            </FeaturedItem>
          ))}
        </FeaturedGrid>
        <Link to="/shop" style={{ display: 'block', textAlign: 'center', marginTop: '2rem' }}>
          View All Products →
        </Link>
      </FeaturedSection>

      <CTASection>
        <h3>Make Your Home Beautiful</h3>
        <p>Every piece tells a story. Find the one that speaks to you.</p>
        <Link to="/shop">
          <HeroButton>Browse Now</HeroButton>
        </Link>
      </CTASection>
    </Container>
  );
};

export default HomePage;
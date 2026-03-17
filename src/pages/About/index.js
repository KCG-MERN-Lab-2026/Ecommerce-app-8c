import React from 'react';
import { Container, Title, Content, Section } from './styles';

const AboutPage = () => {
  return (
    <Container>
      <Title>About Artisan Home</Title>
      
      <Content>
        <Section>
          <h3>Our Story</h3>
          <p>
            Artisan Home was born from a passion for handcrafted, unique pieces that bring warmth and character to every home. We believe that the objects we surround ourselves with should be beautiful, functional, and made with care.
          </p>
        </Section>

        <Section>
          <h3>Our Values</h3>
          <p>
            Every item in our collection is carefully curated or handcrafted with sustainable materials and traditional techniques. We work directly with artisans and makers who share our commitment to quality and craftsmanship.
          </p>
        </Section>

        <Section>
          <h3>Contact Us</h3>
          <p>
            Have questions? We'd love to hear from you. Reach out to us at{' '}
            <a href="mailto:hello@artisanhome.com">hello@artisanhome.com</a>
          </p>
        </Section>
      </Content>
    </Container>
  );
};

export default AboutPage;
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Container, Logo, Nav, NavItem, CartIcon } from './styles';

const Header = ({ cartCount }) => {
  const location = useLocation();

  return (
    <Container>
      <Link to="/">
        <Logo>Artisan Home</Logo>
      </Link>

      <Nav>
        <NavItem to="/" active={location.pathname === '/'}>
          Home
        </NavItem>
        <NavItem to="/shop" active={location.pathname === '/shop'}>
          Shop
        </NavItem>
        <NavItem to="/about" active={location.pathname === '/about'}>
          About
        </NavItem>
      </Nav>

      <Link to="/cart">
        <CartIcon>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {cartCount > 0 && <span className="count">{cartCount}</span>}
        </CartIcon>
      </Link>
    </Container>
  );
};

export default Header;
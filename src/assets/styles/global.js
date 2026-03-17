import { createGlobalStyle } from 'styled-components';

import colors from './variables/colors';

export default createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    outline: 0;
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    height: 100%;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    background: ${colors.bgColor};
    color: ${colors.text.dark.medium};
    font-size: clamp(16px, 1.5vw, 18px);
  }

  body {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body,
  input,
  button {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    line-height: 1.6;
    font-weight: 400;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    font-weight: 600;
    line-height: 1.3;
  }

  h1 {
    font-size: clamp(1.875rem, 4vw, 2.5rem);
  }

  h2 {
    font-size: clamp(1.5rem, 3vw, 2rem);
  }

  h3 {
    font-size: clamp(1.25rem, 2.5vw, 1.5rem);
  }

  h4 {
    font-size: clamp(1.125rem, 2vw, 1.25rem);
  }

  *:focus {
    outline: 2px solid ${colors.primary.light};
    outline-offset: 2px;
  }

  a {
    text-decoration: none;
    color: inherit;
    transition: color 0.2s ease;
  }

  a:hover {
    color: ${colors.primary.main};
  }

  ul {
    list-style: none;
  }

  button {
    cursor: pointer;
    transition: all 0.2s ease;
  }

  button:hover {
    transform: translateY(-1px);
  }

  input, textarea {
    font-family: inherit;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${colors.bgColor};
  }

  ::-webkit-scrollbar-thumb {
    background: ${colors.primary.light};
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${colors.primary.main};
  }
`;

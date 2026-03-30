import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the storefront deals heading', async () => {
  render(<App />);
  const headingElement = await screen.findByText(/top deals for every day/i);
  expect(headingElement).toBeInTheDocument();
});

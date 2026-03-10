import { render, screen } from '@testing-library/react';
import App from './ImageCarousel3D/ImageCarousel3D';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});

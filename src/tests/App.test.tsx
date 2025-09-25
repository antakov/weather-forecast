import { render, screen } from '@testing-library/react';
import App from '@/App';
import { it, expect } from 'vitest';
it('renders title', () => {
  render(<App />);
  expect(screen.getByText(/Weather Forecast/i)).toBeInTheDocument();
});

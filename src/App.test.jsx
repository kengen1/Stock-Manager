import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Card from './components/Card';

test('renders card contents', () => {
  render(<Card>Portfolio value</Card>);
  expect(screen.getByText(/portfolio value/i)).toBeInTheDocument();
});

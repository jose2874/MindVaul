import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import Header from '../components/Header';

describe('Header', () => {
  test('mostra el títol MindVault com a encapçalament principal', () => {
    render(<Header />);
    expect(screen.getByRole('heading', { level: 1, name: 'MindVault' })).toBeInTheDocument();
  });

  test('mostra el subtítol', () => {
    render(<Header />);
    expect(screen.getByText('El teu segon cervell')).toBeInTheDocument();
  });

  test('és un element header', () => {
    render(<Header />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });
});
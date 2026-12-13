import React from 'react';
import { render, screen } from '@testing-library/react';
import Subscribe from '../Subscribe';

describe('Subscribe', () => {
  it('renders the subscribe CTA linking to the substack', () => {
    render(<Subscribe />);
    const link = screen.getByRole('link', { name: /Subscribe/i });
    expect(link).toHaveAttribute('href', 'https://netsepio.substack.com/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer');
  });

  it('renders the community channels', () => {
    render(<Subscribe />);
    expect(screen.getByRole('link', { name: /Discord/i })).toHaveAttribute('href', 'https://discordapp.com/invite/5uaFhNpRF6');
    expect(screen.getByRole('link', { name: /Telegram/i })).toHaveAttribute('href', 'https://t.me/NetSepio');
    expect(screen.getByRole('link', { name: /^X/ })).toHaveAttribute('href', 'https://x.com/netsepio');
  });

  it('names only Erebrus and Sotreus', () => {
    render(<Subscribe />);
    expect(screen.getByRole('heading', { name: /Build the sovereign internet/i })).toBeInTheDocument();
    expect(screen.getByText(/Erebrus and Sotreus/)).toBeInTheDocument();
    expect(screen.queryByText(/ClawBrick/i)).not.toBeInTheDocument();
  });
});

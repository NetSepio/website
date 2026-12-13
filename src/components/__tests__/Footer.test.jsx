import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from '../Footer';

jest.mock('next/link', () => {
  const MockLink = ({ children, href, ...rest }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  );
  MockLink.displayName = 'MockLink';
  return MockLink;
});

describe('Footer', () => {
  it('renders the current year in the copyright line', () => {
    render(<Footer />);
    const year = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`${year}`))).toBeInTheDocument();
  });

  it('links Erebrus and Sotreus to their pages on netsepio.com', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Erebrus' })).toHaveAttribute('href', '/erebrus');
    expect(screen.getByRole('link', { name: 'Sotreus' })).toHaveAttribute('href', '/sotreus');
    expect(screen.queryByText(/ClawBrick/i)).not.toBeInTheDocument();
  });

  it('opens Docs in a new tab', () => {
    render(<Footer />);
    const docs = screen.getByRole('link', { name: 'Docs' });
    expect(docs).toHaveAttribute('href', 'https://docs.netsepio.com/latest');
    expect(docs).toHaveAttribute('target', '_blank');
  });

  it('renders the company links without a target', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Mission' })).toHaveAttribute('href', '/mission');
    expect(screen.getByRole('link', { name: 'Mission' })).not.toHaveAttribute('target');
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/privacy.html');
    expect(screen.getByRole('link', { name: 'Terms of Use' })).toHaveAttribute('href', '/terms.html');
  });

  it('renders all five labelled social links opening in a new tab', () => {
    render(<Footer />);
    const socials = {
      X: 'https://x.com/netsepio',
      Discord: 'https://discordapp.com/invite/5uaFhNpRF6',
      Telegram: 'https://t.me/NetSepio',
      GitHub: 'https://github.com/Netsepio',
      LinkedIn: 'https://www.linkedin.com/company/netsepio/',
    };
    for (const [name, url] of Object.entries(socials)) {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('href', url);
      expect(link).toHaveAttribute('target', '_blank');
    }
  });
});

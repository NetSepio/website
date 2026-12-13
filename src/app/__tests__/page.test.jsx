import React from 'react';
import { render, screen } from '@testing-library/react';
import Home, { metadata } from '../page';

jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

jest.mock('next/link', () => {
  const MockLink = ({ children, href, ...rest }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  );
  MockLink.displayName = 'MockLink';
  return MockLink;
});

describe('Home page', () => {
  it('leads with the three pillars as the hero headline', () => {
    render(<Home />);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent(/Sovereignty/);
    expect(h1).toHaveTextContent(/Security/);
    expect(h1).toHaveTextContent(/Privacy/);
  });

  it('states the mission before the products, then Winners', () => {
    render(<Home />);
    const order = [
      screen.getByRole('heading', { name: /Our mission and vision/i }),
      screen.getByRole('heading', { name: /Private connectivity/i }),
      screen.getByRole('heading', { name: /Protect the self/i }),
      screen.getByRole('heading', { name: /Join the Winners/i }),
    ];
    for (let i = 1; i < order.length; i++) {
      expect(order[i - 1].compareDocumentPosition(order[i]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
  });

  it('shows the mission and the vision statements', () => {
    render(<Home />);
    expect(screen.getByLabelText(/return agency to the people who use the network/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/privacy is the default, security can be verified/i)).toBeInTheDocument();
  });

  it('keeps Erebrus tool details inside the Erebrus section', () => {
    const { container } = render(<Home />);
    const erebrus = container.querySelector('#erebrus');
    ['VPN', 'Firewall', 'Drop', 'Private AI'].forEach((tool) => {
      expect(erebrus).toHaveTextContent(tool);
    });
    expect(container.querySelector('#sotreus')).not.toHaveTextContent(/Firewall/);
  });

  it('links each product to its own page on netsepio.com', () => {
    render(<Home />);
    expect(screen.getByRole('link', { name: /Explore Erebrus/i })).toHaveAttribute('href', '/erebrus');
    expect(screen.getByRole('link', { name: /Explore Sotreus/i })).toHaveAttribute('href', '/sotreus');
  });

  it('no longer mentions ClawBrick', () => {
    const { container } = render(<Home />);
    expect(container).not.toHaveTextContent(/ClawBrick/i);
  });

  it('has its own canonical URL and Open Graph card', () => {
    expect(metadata.alternates.canonical).toBe('/');
    expect(metadata.openGraph.images[0].url).toBe('/images/og/home.png');
    expect(metadata.twitter.card).toBe('summary_large_image');
  });
});

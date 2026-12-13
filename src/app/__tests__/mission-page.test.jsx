import React from 'react';
import { render, screen } from '@testing-library/react';
import MissionPage from '../mission/page';
import { metadata } from '../mission/layout';

jest.mock('next/navigation', () => ({
  usePathname: () => '/mission',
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

describe('MissionPage', () => {
  it('opens with the mission headline', () => {
    render(<MissionPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Sovereignty is not a feature/);
  });

  it('states the mission and the vision', () => {
    render(<MissionPage />);
    expect(screen.getByLabelText(/return agency to the people who use the network/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/privacy is the default/i)).toBeInTheDocument();
  });

  it('renders all six operating principles', () => {
    render(<MissionPage />);
    ['Privacy by default', 'Local-first', 'Censorship-resistant', 'User-owned', 'Resilient by design', 'Open by conviction'].forEach((title) => {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    });
  });

  it('presents only Erebrus and Sotreus', () => {
    const { container } = render(<MissionPage />);
    expect(screen.getByRole('link', { name: /Explore Erebrus/ })).toHaveAttribute('href', '/erebrus');
    expect(screen.getByRole('link', { name: /Explore Sotreus/ })).toHaveAttribute('href', '/sotreus');
    expect(container).not.toHaveTextContent(/ClawBrick|Genevieve/i);
  });

  it('has its own Open Graph card', () => {
    expect(metadata.alternates.canonical).toBe('/mission');
    expect(metadata.openGraph.images[0].url).toBe('/images/og/mission.png');
  });
});

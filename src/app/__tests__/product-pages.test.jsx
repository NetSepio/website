import React from 'react';
import { render, screen } from '@testing-library/react';
import Erebrus, { metadata as erebrusMetadata } from '../erebrus/page';
import Sotreus, { metadata as sotreusMetadata } from '../sotreus/page';

jest.mock('next/navigation', () => ({
  usePathname: () => '/erebrus',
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

describe('Erebrus page', () => {
  it('renders the product hero and tagline', () => {
    render(<Erebrus />);
    expect(screen.getByRole('heading', { level: 1, name: 'Erebrus' })).toBeInTheDocument();
    expect(screen.getAllByText('Private connectivity. Post-quantum ready.').length).toBeGreaterThan(0);
  });

  it('links out for downloads', () => {
    render(<Erebrus />);
    const play = screen.getAllByRole('link', { name: /Google Play/ })[0];
    expect(play).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=com.erebrus.vpn');
    expect(play).toHaveAttribute('target', '_blank');
    expect(screen.getAllByRole('link', { name: /TestFlight/ })[0]).toHaveAttribute('href', 'https://testflight.apple.com/join/URzZf6JH');
    expect(screen.getByRole('link', { name: /Visit erebrus.io/ })).toHaveAttribute('href', 'https://erebrus.io/');
  });

  it('shows all four tools linking to erebrus.io', () => {
    render(<Erebrus />);
    expect(screen.getByRole('link', { name: /Firewall/ })).toHaveAttribute('href', 'https://erebrus.io/firewall');
    expect(screen.getByRole('link', { name: /^Drop/ })).toHaveAttribute('href', 'https://erebrus.io/drop');
    expect(screen.getByRole('link', { name: /Private AI/ })).toHaveAttribute('href', 'https://erebrus.io/ai');
  });

  it('keeps post-quantum claims inside the documented boundary', () => {
    const { container } = render(<Erebrus />);
    expect(container).toHaveTextContent(/ML-KEM-768 \+ X25519/);
    expect(container).toHaveTextContent(/Still classical/i);
    expect(container).toHaveTextContent(/no FIPS or compliance claim/i);
    expect(container).not.toHaveTextContent(/quantum-proof|quantum-safe|unbreakable/i);
  });

  it('has its own Open Graph card', () => {
    expect(erebrusMetadata.alternates.canonical).toBe('/erebrus');
    expect(erebrusMetadata.openGraph.url).toBe('/erebrus');
    expect(erebrusMetadata.openGraph.images[0].url).toBe('/images/og/erebrus.png');
    expect(erebrusMetadata.twitter.images[0].url).toBe('/images/og/erebrus.png');
  });
});

describe('Sotreus page', () => {
  it('renders the product hero and tagline', () => {
    render(<Sotreus />);
    expect(screen.getByRole('heading', { level: 1, name: 'Sotreus' })).toBeInTheDocument();
    expect(screen.getByText('Protect the self. Perceive the world.')).toBeInTheDocument();
  });

  it('links out to sotreus.com for downloads', () => {
    render(<Sotreus />);
    const download = screen.getAllByRole('link', { name: /Download for Android/ })[0];
    expect(download).toHaveAttribute('href', 'https://sotreus.com/#download');
    expect(download).toHaveAttribute('target', '_blank');
    expect(screen.getAllByRole('link', { name: /Visit sotreus.com/ })[0]).toHaveAttribute('href', 'https://sotreus.com/');
  });

  it('answers the five questions', () => {
    render(<Sotreus />);
    ['What is here?', 'What is familiar?', 'What changed?', 'What have I seen before?', 'What is around or above me?'].forEach((q) => {
      expect(screen.getByRole('heading', { name: q })).toBeInTheDocument();
    });
  });

  it('has its own Open Graph card', () => {
    expect(sotreusMetadata.alternates.canonical).toBe('/sotreus');
    expect(sotreusMetadata.openGraph.images[0].url).toBe('/images/og/sotreus.png');
  });
});

import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import NavBar from '../NavBar';

let pathname = '/';
jest.mock('next/navigation', () => ({
  usePathname: () => pathname,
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

describe('NavBar', () => {
  beforeEach(() => {
    pathname = '/';
    window.scrollY = 0;
  });

  it('shows only Mission, Erebrus, Sotreus and Docs', () => {
    render(<NavBar />);
    const expected = {
      Mission: '/mission',
      Erebrus: '/erebrus',
      Sotreus: '/sotreus',
      Docs: 'https://docs.netsepio.com/latest',
    };
    for (const [name, url] of Object.entries(expected)) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', url);
    }
    expect(screen.queryByRole('link', { name: /ClawBrick/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Winners/i })).not.toBeInTheDocument();
  });

  it('opens Docs in a new tab and keeps product pages on netsepio.com', () => {
    render(<NavBar />);
    const docs = screen.getByRole('link', { name: 'Docs' });
    expect(docs).toHaveAttribute('target', '_blank');
    expect(docs).toHaveAttribute('rel', 'noreferrer');
    ['Mission', 'Erebrus', 'Sotreus'].forEach((name) => {
      expect(screen.getByRole('link', { name })).not.toHaveAttribute('target');
    });
  });

  it('links the logo home', () => {
    render(<NavBar />);
    expect(screen.getByRole('link', { name: 'NetSepio home' })).toHaveAttribute('href', '/');
  });

  it('marks the current page', () => {
    pathname = '/sotreus';
    render(<NavBar />);
    expect(screen.getByRole('link', { name: 'Sotreus' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Erebrus' })).not.toHaveAttribute('aria-current');
  });

  it('toggles the mobile menu', () => {
    render(<NavBar />);
    const toggle = screen.getByRole('button', { name: 'Menu' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggle);
    const close = screen.getByRole('button', { name: 'Close' });
    expect(close).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getAllByRole('link', { name: 'Erebrus' })).toHaveLength(2);
    fireEvent.click(close);
    expect(screen.getByRole('button', { name: 'Menu' })).toBeInTheDocument();
  });

  it('adds the scrolled styling past the threshold', () => {
    const { container } = render(<NavBar />);
    const nav = container.querySelector('nav');
    expect(nav).toHaveClass('bg-transparent');

    act(() => {
      window.scrollY = 50;
      window.dispatchEvent(new Event('scroll'));
    });
    expect(nav).toHaveClass('bg-ink/80');
    expect(nav).not.toHaveClass('bg-transparent');
  });
});

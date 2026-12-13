import React from 'react';
import { render, screen, within } from '@testing-library/react';
import NotFound, { metadata } from '../not-found';

jest.mock('next/navigation', () => ({
  usePathname: () => '/missing',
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

const visit = (path) => window.history.pushState({}, '', path);

describe('NotFound', () => {
  afterEach(() => visit('/'));

  it('explains the page is missing', () => {
    visit('/some/old-link');
    render(<NotFound />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Nothing here. Not even logs.');
  });

  it('links back home, to each product and to the docs', () => {
    visit('/some/old-link');
    render(<NotFound />);
    expect(screen.getByRole('link', { name: /Back to home/ })).toHaveAttribute('href', '/');
    const popular = within(screen.getByRole('navigation', { name: 'Popular pages' }));
    expect(popular.getByRole('link', { name: 'Erebrus' })).toHaveAttribute('href', '/erebrus');
    expect(popular.getByRole('link', { name: 'Sotreus' })).toHaveAttribute('href', '/sotreus');
    expect(popular.getByRole('link', { name: 'Mission' })).toHaveAttribute('href', '/mission');
    expect(popular.getByRole('link', { name: 'Docs' })).toHaveAttribute('target', '_blank');
  });

  it('shows an access record that keeps nothing about the visitor', () => {
    visit('/some/old-link');
    render(<NotFound />);
    const record = within(screen.getByLabelText('What we know about this visit'));
    const requested = record.getAllByText('/some/old-link');
    expect(requested.some((el) => el.classList.contains('sr-only'))).toBe(true);
    expect(record.getByText('Not identified')).toBeInTheDocument();
    expect(record.getAllByText('None')).toHaveLength(3);
    expect(record.getByText('Page not found')).toBeInTheDocument();
    expect(screen.getByText(/exists only in your browser/)).toBeInTheDocument();
  });

  it('offers the closest page for a typo', () => {
    visit('/erebus');
    render(<NotFound />);
    expect(screen.getByRole('link', { name: /Did you mean \/erebrus\?/ })).toHaveAttribute('href', '/erebrus');
  });

  it('offers no guess when nothing is close', () => {
    visit('/some/old-link');
    render(<NotFound />);
    expect(screen.queryByRole('link', { name: /Did you mean/ })).not.toBeInTheDocument();
  });

  it('keeps the page out of search results', () => {
    expect(metadata.title).toBe('Page not found | NetSepio');
    expect(metadata.robots.index).toBe(false);
  });
});

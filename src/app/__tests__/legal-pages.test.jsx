import React from 'react';
import { render, screen, within } from '@testing-library/react';
import PrivacyPolicyPage, { metadata as privacyMetadata } from '../privacy.html/page';
import TermsOfUsePage, { metadata as termsMetadata } from '../terms.html/page';

let pathname = '/privacy.html';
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

const expectCompanyDetails = () => {
  const section = document.getElementById('who-we-are');
  expect(within(section).getByRole('heading', { name: 'Who we are' })).toBeInTheDocument();
  expect(section).toHaveTextContent('NetSepio LLC');
  expect(section).toHaveTextContent('Tbilisi');
  expect(section).toHaveTextContent('Georgia');
  expect(within(section).getByRole('link', { name: 'support@netsepio.com' })).toHaveAttribute('href', 'mailto:support@netsepio.com');
};

describe('PrivacyPolicyPage', () => {
  beforeEach(() => {
    pathname = '/privacy.html';
  });

  it('has its own canonical URL and Open Graph card', () => {
    expect(privacyMetadata.title).toBe('Privacy Policy | NetSepio');
    expect(privacyMetadata.alternates.canonical).toBe('/privacy.html');
    expect(privacyMetadata.openGraph.url).toBe('/privacy.html');
    expect(privacyMetadata.openGraph.images[0].url).toBe('/images/og/privacy.png');
    expect(privacyMetadata.twitter.card).toBe('summary_large_image');
  });

  it('renders the title and marks it as the current legal document', () => {
    render(<PrivacyPolicyPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Privacy\s*Policy/);
    const tabs = screen.getByRole('navigation', { name: 'Legal documents' });
    expect(within(tabs).getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('aria-current', 'page');
    expect(within(tabs).getByRole('link', { name: 'Terms of Use' })).toHaveAttribute('href', '/terms.html');
  });

  it('opens with who we are, including the company details', () => {
    render(<PrivacyPolicyPage />);
    expectCompanyDetails();
  });

  it('describes the site accurately: no cookies, analytics or trackers', () => {
    const { container } = render(<PrivacyPolicyPage />);
    expect(container).toHaveTextContent(/uses no analytics, no cookies, no tracking pixels/);
    expect(container).toHaveTextContent(/GitHub Pages/);
    expect(container).not.toHaveTextContent(/Session cookies|Persistent cookies|Web beacons/);
  });

  it('lists every section in the table of contents', () => {
    render(<PrivacyPolicyPage />);
    const toc = screen.getByRole('navigation', { name: 'On this page' });
    ['Who we are', 'What this policy covers', 'Your choices and rights', 'Contact'].forEach((title) => {
      expect(within(toc).getByRole('link', { name: new RegExp(title) })).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
    });
  });

  it('points to the Erebrus and Sotreus product policies', () => {
    render(<PrivacyPolicyPage />);
    expect(screen.getByRole('link', { name: /Erebrus Privacy Policy/ })).toHaveAttribute('href', 'https://erebrus.io/privacy');
    expect(screen.getByRole('link', { name: /Sotreus Privacy Policy/ })).toHaveAttribute('href', 'https://sotreus.com/privacy');
  });
});

describe('TermsOfUsePage', () => {
  beforeEach(() => {
    pathname = '/terms.html';
  });

  it('has its own canonical URL and Open Graph card', () => {
    expect(termsMetadata.title).toBe('Terms of Use | NetSepio');
    expect(termsMetadata.alternates.canonical).toBe('/terms.html');
    expect(termsMetadata.openGraph.images[0].url).toBe('/images/og/terms.png');
  });

  it('renders the title and marks it as the current legal document', () => {
    render(<TermsOfUsePage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Terms of\s*Use/);
    const tabs = screen.getByRole('navigation', { name: 'Legal documents' });
    expect(within(tabs).getByRole('link', { name: 'Terms of Use' })).toHaveAttribute('aria-current', 'page');
  });

  it('opens with who we are, including the company details', () => {
    render(<TermsOfUsePage />);
    expectCompanyDetails();
  });

  it('renders the key terms sections', () => {
    render(<TermsOfUsePage />);
    ['Agreement to these Terms', 'Acceptable use', 'Intellectual property', 'Limitation of liability', 'Governing law and disputes'].forEach((title) => {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
    });
  });

  it('points to the Erebrus and Sotreus product terms', () => {
    render(<TermsOfUsePage />);
    expect(screen.getAllByRole('link', { name: /erebrus.io\/terms|Erebrus Terms/ })[0]).toHaveAttribute('href', 'https://erebrus.io/terms');
    expect(screen.getAllByRole('link', { name: /sotreus.com\/terms|Sotreus Terms/ })[0]).toHaveAttribute('href', 'https://sotreus.com/terms');
  });
});

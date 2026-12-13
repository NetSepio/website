import React from 'react';
import { render } from '@testing-library/react';
import NetworkGlobe from '../visuals/NetworkGlobe';
import SignalRadar from '../visuals/SignalRadar';
import KeyTunnel from '../visuals/KeyTunnel';
import KeyPath from '../visuals/KeyPath';

describe('animated visuals', () => {
  it.each([
    ['NetworkGlobe', NetworkGlobe],
    ['SignalRadar', SignalRadar],
    ['KeyTunnel', KeyTunnel],
  ])('%s renders a decorative canvas without a 2D context', (_, Visual) => {
    const { container, unmount } = render(<Visual />);
    const canvas = container.querySelector('canvas');
    expect(canvas).toBeInTheDocument();
    expect(canvas).toHaveAttribute('aria-hidden', 'true');
    unmount();
  });

  it('KeyPath shows the four hops a sealed key takes', () => {
    const { container } = render(<KeyPath />);
    ['Your phone', 'Gateway', 'Your node', 'The web'].forEach((label) => {
      expect(container).toHaveTextContent(label);
    });
    expect(container).toHaveTextContent("relays it, can't open it");
  });
});

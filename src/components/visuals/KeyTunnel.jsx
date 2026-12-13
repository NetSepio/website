'use client';

import React, { useRef } from 'react';
import { useCanvasLoop } from '../../lib/useCanvasLoop';

/* Erebrus tunnel: frames rushing past toward a sealed key at the vanishing point. */

const ORANGE = '255,107,53';
const TEAL = '8,217,197';
const RINGS = 16;
const STREAKS = 90;

const STREAK_SEED = Array.from({ length: STREAKS }, (_, i) => ({
    angle: (i * 2.399963) % (Math.PI * 2),
    offset: (i * 0.618034) % 1,
    teal: i % 5 === 0,
}));

const roundRect = (ctx, x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
};

const KeyTunnel = ({ className = '' }) => {
    const ref = useRef(null);

    useCanvasLoop(
        ref,
        (ctx, s, t) => {
            const { w, h } = s;
            if (!w || !h) return;
            const cx = w * 0.5 + s.px * 60;
            const cy = h * 0.36 + s.py * 40;
            const span = Math.max(w, h);

            // Frames, far to near
            for (let i = 0; i < RINGS; i++) {
                const z = (i / RINGS + t * 0.09) % 1;
                const k = 0.02 + z ** 2.4 * 1.5;
                const rw = w * k;
                const rh = h * k;
                const alpha = Math.min(1, z * 6) * (1 - z) * 0.75;
                ctx.strokeStyle = `rgba(${ORANGE},${alpha})`;
                ctx.lineWidth = 0.6 + z * 1.6;
                roundRect(ctx, cx - rw / 2, cy - rh / 2, rw, rh, 18 * k + 4);
                ctx.stroke();
            }

            // Streaks flying outward
            ctx.lineCap = 'round';
            for (const sd of STREAK_SEED) {
                const z = (sd.offset + t * 0.22) % 1;
                const d0 = span * 0.02 + z ** 2 * span * 0.7;
                const d1 = d0 + 8 + z * 40;
                const ca = Math.cos(sd.angle);
                const sa = Math.sin(sd.angle);
                ctx.strokeStyle = `rgba(${sd.teal ? TEAL : ORANGE},${z * (1 - z) * 1.6})`;
                ctx.lineWidth = 0.5 + z * 1.5;
                ctx.beginPath();
                ctx.moveTo(cx + ca * d0, cy + sa * d0);
                ctx.lineTo(cx + ca * d1, cy + sa * d1);
                ctx.stroke();
            }

            // Sealed key at the vanishing point
            const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
            const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 90 + 30 * pulse);
            glow.addColorStop(0, `rgba(${ORANGE},0.55)`);
            glow.addColorStop(1, `rgba(${ORANGE},0)`);
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(cx, cy, 120, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fff4ee';
            ctx.beginPath();
            ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
            ctx.fill();
        },
        { pointer: true }
    );

    return <canvas ref={ref} aria-hidden="true" className={`block h-full w-full ${className}`} />;
};

export default KeyTunnel;

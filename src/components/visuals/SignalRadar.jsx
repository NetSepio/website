'use client';

import React, { useRef } from 'react';
import { useCanvasLoop } from '../../lib/useCanvasLoop';

/* Sotreus listening field: a sweep that lights up sensed, network-reported and predicted signals. */

const AMBER = '242,179,61';
const BLUE = '108,184,240';
const VIOLET = '185,166,255';
const BONE = '233,230,223';

const BLIPS = [
    { a: 0.55, r: 0.42, c: AMBER },
    { a: 1.35, r: 0.68, c: AMBER },
    { a: 2.2, r: 0.3, c: AMBER, tagged: true },
    { a: 2.9, r: 0.58, c: BONE },
    { a: 3.6, r: 0.78, c: AMBER },
    { a: 4.3, r: 0.48, c: AMBER },
    { a: 5.05, r: 0.24, c: BONE },
    { a: 5.7, r: 0.62, c: AMBER, tagged: true },
    { a: 0.15, r: 0.86, c: AMBER },
    { a: 3.25, r: 0.18, c: AMBER },
];

const TAU = Math.PI * 2;

const SignalRadar = ({ className = '' }) => {
    const ref = useRef(null);

    useCanvasLoop(
        ref,
        (ctx, s, t) => {
            const { w, h } = s;
            if (!w || !h) return;
            const R = Math.min(w, h) * 0.46;
            const cx = w / 2 + s.px * 14;
            const cy = h / 2 + s.py * 10;
            const sweep = (t * 1.05) % TAU;

            // Rings and crosshair
            ctx.lineWidth = 1;
            for (let i = 1; i <= 4; i++) {
                ctx.strokeStyle = i === 4 ? 'rgba(59,50,32,0.95)' : 'rgba(59,50,32,0.7)';
                ctx.beginPath();
                ctx.arc(cx, cy, (R * i) / 4, 0, TAU);
                ctx.stroke();
            }
            ctx.strokeStyle = 'rgba(59,50,32,0.55)';
            ctx.beginPath();
            ctx.moveTo(cx - R, cy);
            ctx.lineTo(cx + R, cy);
            ctx.moveTo(cx, cy - R);
            ctx.lineTo(cx, cy + R);
            ctx.stroke();

            // Tick marks
            for (let i = 0; i < 72; i++) {
                const a = (i / 72) * TAU;
                const len = i % 6 === 0 ? 10 : 4;
                ctx.strokeStyle = 'rgba(242,179,61,0.35)';
                ctx.beginPath();
                ctx.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
                ctx.lineTo(cx + Math.cos(a) * (R + len), cy + Math.sin(a) * (R + len));
                ctx.stroke();
            }

            // Sweep wedge
            const wedge = 0.9;
            const steps = 24;
            for (let i = 0; i < steps; i++) {
                const a0 = sweep - wedge * (i / steps);
                const a1 = sweep - wedge * ((i + 1) / steps);
                ctx.fillStyle = `rgba(${AMBER},${0.22 * (1 - i / steps) ** 1.6})`;
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.arc(cx, cy, R, a1, a0);
                ctx.closePath();
                ctx.fill();
            }
            ctx.strokeStyle = `rgba(${AMBER},0.85)`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(sweep) * R, cy + Math.sin(sweep) * R);
            ctx.stroke();

            const glowFor = (angle) => {
                const since = (sweep - angle + TAU * 4) % TAU;
                return Math.exp(-since / 1.5);
            };

            // Sensed / remembered blips
            for (const b of BLIPS) {
                const x = cx + Math.cos(b.a) * b.r * R;
                const y = cy + Math.sin(b.a) * b.r * R;
                const g = glowFor(b.a);
                ctx.fillStyle = `rgba(${b.c},${0.15 + 0.85 * g})`;
                ctx.beginPath();
                ctx.arc(x, y, 3 + 2 * g, 0, TAU);
                ctx.fill();
                if (b.tagged) {
                    ctx.strokeStyle = `rgba(${b.c},${0.35 + 0.5 * g})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.arc(x, y, 10, 0, TAU);
                    ctx.stroke();
                }
            }

            // Network-reported aircraft crossing
            const ft = (t * 0.035) % 1;
            const ax = cx - R * 0.9 + ft * R * 1.8;
            const ay = cy - R * 0.55 + ft * R * 0.5;
            ctx.strokeStyle = `rgba(${BLUE},0.35)`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax - R * 0.18, ay - R * 0.05);
            ctx.lineTo(ax, ay);
            ctx.stroke();
            ctx.fillStyle = `rgb(${BLUE})`;
            ctx.beginPath();
            ctx.arc(ax, ay, 3.5, 0, TAU);
            ctx.fill();

            // Predicted satellite pass
            ctx.setLineDash([3, 6]);
            ctx.strokeStyle = `rgba(${VIOLET},0.35)`;
            ctx.beginPath();
            ctx.arc(cx + R * 0.2, cy + R * 1.25, R * 1.25, Math.PI * 1.18, Math.PI * 1.82);
            ctx.stroke();
            ctx.setLineDash([]);
            const st = Math.PI * 1.18 + ((t * 0.05) % 1) * Math.PI * 0.64;
            ctx.fillStyle = `rgb(${VIOLET})`;
            ctx.beginPath();
            ctx.arc(cx + R * 0.2 + Math.cos(st) * R * 1.25, cy + R * 1.25 + Math.sin(st) * R * 1.25, 3.5, 0, TAU);
            ctx.fill();

            // You
            ctx.fillStyle = `rgb(${BONE})`;
            ctx.beginPath();
            ctx.arc(cx, cy, 4, 0, TAU);
            ctx.fill();
        },
        { pointer: true }
    );

    return <canvas ref={ref} aria-hidden="true" className={`block h-full w-full ${className}`} />;
};

export default SignalRadar;

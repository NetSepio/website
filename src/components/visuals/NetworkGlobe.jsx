'use client';

import React, { useRef } from 'react';
import { useCanvasLoop } from '../../lib/useCanvasLoop';

/* A slowly turning dot globe with glowing nodes and key-carrying arcs between them. */

const DOTS = 2400;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

const SPHERE = (() => {
    const pts = new Float32Array(DOTS * 3);
    for (let i = 0; i < DOTS; i++) {
        const y = 1 - (i / (DOTS - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const th = GOLDEN * i;
        pts[i * 3] = Math.cos(th) * r;
        pts[i * 3 + 1] = y;
        pts[i * 3 + 2] = Math.sin(th) * r;
    }
    return pts;
})();

const fromLatLon = (lat, lon) => {
    const p = (lat * Math.PI) / 180;
    const l = (lon * Math.PI) / 180;
    return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)];
};

const NODES = [
    [37.7, -122.4], [40.7, -74.0], [51.5, -0.1], [52.5, 13.4], [25.2, 55.3],
    [19.1, 72.9], [1.35, 103.8], [35.7, 139.7], [-8.65, 115.2], [-23.5, -46.6],
    [-33.9, 151.2], [6.5, 3.4],
].map(([lat, lon]) => fromLatLon(lat, lon));

const ORANGE = '255,107,53';
const TEAL = '8,217,197';
const AMBER = '242,179,61';
const WHITE = '230,255,251';

const ARC_DEFS = [
    [0, 1, ORANGE], [1, 2, TEAL], [2, 3, WHITE], [3, 4, ORANGE], [4, 5, AMBER], [5, 6, TEAL],
    [6, 7, ORANGE], [6, 8, AMBER], [7, 10, TEAL], [9, 1, AMBER], [11, 2, ORANGE], [8, 10, WHITE],
];

const slerp = (a, b, t) => {
    const d = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const om = Math.acos(d);
    if (om < 1e-4) return a.slice();
    const s = Math.sin(om);
    const k1 = Math.sin((1 - t) * om) / s;
    const k2 = Math.sin(t * om) / s;
    return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
};

const ARC_STEPS = 48;
const ARCS = ARC_DEFS.map(([from, to, color], i) => {
    const a = NODES[from];
    const b = NODES[to];
    const om = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
    const lift = 0.08 + 0.22 * (om / Math.PI);
    const pts = [];
    for (let s = 0; s <= ARC_STEPS; s++) {
        const t = s / ARC_STEPS;
        const p = slerp(a, b, t);
        const k = 1 + lift * Math.sin(Math.PI * t);
        pts.push([p[0] * k, p[1] * k, p[2] * k]);
    }
    return { pts, color, speed: 0.16 + (i % 4) * 0.035, offset: (i * 0.37) % 1 };
});

const NetworkGlobe = ({ className = '', anchorX = 0.5, anchorY = 0.5, scale = 0.46 }) => {
    const ref = useRef(null);

    useCanvasLoop(
        ref,
        (ctx, s, t) => {
            const { w, h } = s;
            if (!w || !h) return;
            const R = Math.min(w, h) * scale;
            const cx = w * anchorX + s.px * 24;
            const cy = h * anchorY + s.py * 18;
            const rot = t * 0.07 + s.px * 0.5;
            const tilt = 0.36 + s.py * 0.22;
            const cr = Math.cos(rot);
            const sr = Math.sin(rot);
            const ct = Math.cos(tilt);
            const st = Math.sin(tilt);
            const project = (x, y, z) => {
                const x1 = x * cr + z * sr;
                const z1 = -x * sr + z * cr;
                const y2 = y * ct - z1 * st;
                const z2 = y * st + z1 * ct;
                return [cx + x1 * R, cy - y2 * R, z2];
            };
            const visible = (sx, sy, z) => z > 0 || (sx - cx) ** 2 + (sy - cy) ** 2 > R * R;

            // Atmosphere and body
            const halo = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.45);
            halo.addColorStop(0, 'rgba(8,217,197,0.13)');
            halo.addColorStop(1, 'rgba(8,217,197,0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(cx, cy, R * 1.45, 0, Math.PI * 2);
            ctx.fill();

            const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.45, R * 0.1, cx, cy, R);
            body.addColorStop(0, 'rgba(16,58,70,0.92)');
            body.addColorStop(1, 'rgba(5,12,27,0.92)');
            ctx.fillStyle = body;
            ctx.beginPath();
            ctx.arc(cx, cy, R, 0, Math.PI * 2);
            ctx.fill();

            // Dot shell
            ctx.fillStyle = `rgb(${TEAL})`;
            for (let i = 0; i < DOTS; i++) {
                const [sx, sy, z] = project(SPHERE[i * 3], SPHERE[i * 3 + 1], SPHERE[i * 3 + 2]);
                if (z < 0) {
                    ctx.globalAlpha = 0.05;
                    ctx.fillRect(sx - 0.5, sy - 0.5, 1, 1);
                } else {
                    ctx.globalAlpha = 0.22 + 0.78 * z;
                    const size = 1.1 + 1.3 * z;
                    ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
                }
            }
            ctx.globalAlpha = 1;

            // Limb
            ctx.strokeStyle = 'rgba(127,245,234,0.32)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(cx, cy, R, 0, Math.PI * 2);
            ctx.stroke();

            // Graticule
            ctx.lineWidth = 1;
            const strokeLine = (pts) => {
                for (let i = 1; i < pts.length; i++) {
                    const z = pts[i][2];
                    if (z <= 0) continue;
                    ctx.strokeStyle = `rgba(${TEAL},${0.05 + 0.16 * z})`;
                    ctx.beginPath();
                    ctx.moveTo(pts[i - 1][0], pts[i - 1][1]);
                    ctx.lineTo(pts[i][0], pts[i][1]);
                    ctx.stroke();
                }
            };
            for (let m = 0; m < 6; m++) {
                const lon = (m / 6) * Math.PI;
                const pts = [];
                for (let k = 0; k <= 40; k++) {
                    const lat = -Math.PI / 2 + (k / 40) * Math.PI;
                    pts.push(project(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)));
                }
                strokeLine(pts);
                strokeLine(pts.map(([x, y, z], idx) => {
                    const lat = -Math.PI / 2 + (idx / 40) * Math.PI;
                    return project(-Math.cos(lat) * Math.sin(lon), Math.sin(lat), -Math.cos(lat) * Math.cos(lon));
                }));
            }
            for (let p = 1; p < 6; p++) {
                const lat = -Math.PI / 2 + (p / 6) * Math.PI;
                const pts = [];
                for (let k = 0; k <= 64; k++) {
                    const lon = (k / 64) * Math.PI * 2;
                    pts.push(project(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)));
                }
                strokeLine(pts);
            }

            // Arcs with travelling pulses
            ctx.lineCap = 'round';
            for (const arc of ARCS) {
                const proj = arc.pts.map((p) => project(p[0], p[1], p[2]));
                ctx.lineWidth = 1;
                for (let i = 1; i < proj.length; i++) {
                    const [x0, y0] = proj[i - 1];
                    const [x1, y1, z1] = proj[i];
                    ctx.strokeStyle = `rgba(${arc.color},${visible(x1, y1, z1) ? 0.32 : 0.04})`;
                    ctx.beginPath();
                    ctx.moveTo(x0, y0);
                    ctx.lineTo(x1, y1);
                    ctx.stroke();
                }
                const head = ((t * arc.speed + arc.offset) % 1) * ARC_STEPS;
                const hi = Math.floor(head);
                for (let k = 0; k < 10; k++) {
                    const i = hi - k;
                    if (i < 1) break;
                    const [x0, y0] = proj[i - 1];
                    const [x1, y1, z1] = proj[i];
                    if (!visible(x1, y1, z1)) continue;
                    ctx.strokeStyle = `rgba(${arc.color},${(1 - k / 10) * 0.95})`;
                    ctx.lineWidth = 2.2 - k * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(x0, y0);
                    ctx.lineTo(x1, y1);
                    ctx.stroke();
                }
                const [hx, hy, hz] = proj[Math.min(hi, ARC_STEPS)];
                if (visible(hx, hy, hz)) {
                    ctx.fillStyle = `rgba(${arc.color},0.25)`;
                    ctx.beginPath();
                    ctx.arc(hx, hy, 6, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = `rgb(${arc.color})`;
                    ctx.beginPath();
                    ctx.arc(hx, hy, 2.2, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            // Nodes
            NODES.forEach((n, i) => {
                const [sx, sy, z] = project(n[0], n[1], n[2]);
                if (z <= 0) return;
                const pulse = 0.5 + 0.5 * Math.sin(t * 2 + i);
                ctx.fillStyle = `rgba(${TEAL},${0.12 + 0.18 * pulse})`;
                ctx.beginPath();
                ctx.arc(sx, sy, 6 + 5 * pulse, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = `rgba(${WHITE},${0.5 + 0.5 * z})`;
                ctx.beginPath();
                ctx.arc(sx, sy, 2.4, 0, Math.PI * 2);
                ctx.fill();
            });
        },
        { pointer: true }
    );

    return <canvas ref={ref} aria-hidden="true" className={`block h-full w-full ${className}`} />;
};

export default NetworkGlobe;

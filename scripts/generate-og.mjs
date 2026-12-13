/**
 * Generates the Open Graph cards for each page (public/images/og/*.png) in the
 * manifesto theme, plus the favicon and app icons from the vector mark
 * (public/images/netsepio-mark.svg). Runs automatically as part of `pnpm build`.
 */
import og from 'next/og.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { ImageResponse } = og;

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relPath) => {
    try {
        return fs.readFileSync(path.join(root, relPath));
    } catch (err) {
        throw new Error(`Failed to read required asset "${relPath}": ${err.message}`, { cause: err });
    }
};

const VOID = '#020608';
const INK = '#040915';
const TEAL = '#08d9c5';
const ORANGE = '#FF6B35';
const AMBER = '#F2B33D';
const FOG = '#A3B3C2';
const WIDTH = 1200;
const HEIGHT = 630;

// Minimal JSX-free element helper for satori
const h = (type, props, ...children) => ({
    type,
    props: { ...props, children: children.length <= 1 ? children[0] : children },
});

const svgUri = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

/* The dot globe from the homepage hero, frozen as an SVG. */
function globeSvg(size) {
    const R = size * 0.46;
    const c = size / 2;
    const rot = 0.9;
    const tilt = 0.36;
    const project = ([x, y, z]) => {
        const x1 = x * Math.cos(rot) + z * Math.sin(rot);
        const z1 = -x * Math.sin(rot) + z * Math.cos(rot);
        const y2 = y * Math.cos(tilt) - z1 * Math.sin(tilt);
        const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt);
        return [c + x1 * R, c - y2 * R, z2];
    };
    const n = 1400;
    const golden = Math.PI * (3 - Math.sqrt(5));
    let dots = '';
    for (let i = 0; i < n; i++) {
        const y = 1 - (i / (n - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const [sx, sy, z] = project([Math.cos(golden * i) * r, y, Math.sin(golden * i) * r]);
        if (z <= 0) continue;
        dots += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${(0.7 + 1.1 * z).toFixed(2)}" fill="${TEAL}" fill-opacity="${(0.2 + 0.75 * z).toFixed(2)}"/>`;
    }
    const ll = (lat, lon) => {
        const p = (lat * Math.PI) / 180;
        const l = (lon * Math.PI) / 180;
        return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)];
    };
    const nodes = [[51.5, -0.1], [52.5, 13.4], [25.2, 55.3], [19.1, 72.9], [1.35, 103.8], [6.5, 3.4], [40.7, -74]].map((p) => ll(...p));
    const arcs = [[0, 1, ORANGE], [1, 2, TEAL], [2, 3, AMBER], [3, 4, ORANGE], [5, 0, TEAL], [6, 0, AMBER]];
    let paths = '';
    for (const [a, b, color] of arcs) {
        const A = nodes[a];
        const B = nodes[b];
        const om = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]);
        let d = '';
        for (let s = 0; s <= 32; s++) {
            const t = s / 32;
            const k1 = Math.sin((1 - t) * om) / Math.sin(om);
            const k2 = Math.sin(t * om) / Math.sin(om);
            const lift = 1 + (0.08 + 0.22 * (om / Math.PI)) * Math.sin(Math.PI * t);
            const [x, y] = project([0, 1, 2].map((i) => (A[i] * k1 + B[i] * k2) * lift));
            d += `${s ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
        }
        paths += `<path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-opacity="0.85"/>`;
    }
    const nodeDots = nodes
        .map(project)
        .filter(([, , z]) => z > 0)
        .map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${TEAL}" fill-opacity="0.25"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="#E6FFFB"/>`)
        .join('');
    return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
<defs><radialGradient id="b" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#103a46"/><stop offset="1" stop-color="#050c1b"/></radialGradient>
<radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0.8" stop-color="${TEAL}" stop-opacity="0.16"/><stop offset="1" stop-color="${TEAL}" stop-opacity="0"/></radialGradient></defs>
<circle cx="${c}" cy="${c}" r="${size / 2}" fill="url(#halo)"/>
<circle cx="${c}" cy="${c}" r="${R}" fill="url(#b)"/>${dots}
<circle cx="${c}" cy="${c}" r="${R}" fill="none" stroke="#7FF5EA" stroke-opacity="0.4"/>${paths}${nodeDots}</svg>`);
}

function radarSvg(size) {
    const c = size / 2;
    const R = size * 0.46;
    const rings = [1, 2, 3, 4].map((i) => `<circle cx="${c}" cy="${c}" r="${(R * i) / 4}" fill="none" stroke="#3B3220" stroke-width="1.5"/>`).join('');
    const blips = [[0.6, 0.42, AMBER], [1.4, 0.7, AMBER], [2.3, 0.3, AMBER], [3.6, 0.78, AMBER], [4.3, 0.5, AMBER], [5.1, 0.25, '#E9E6DF'], [3.1, 0.62, '#6CB8F0'], [4.8, 0.88, '#B9A6FF']]
        .map(([a, r, color]) => `<circle cx="${(c + Math.cos(a) * r * R).toFixed(1)}" cy="${(c + Math.sin(a) * r * R).toFixed(1)}" r="6" fill="${color}"/>`)
        .join('');
    const a0 = -0.2;
    const a1 = -1.1;
    const wedge = `<path d="M${c} ${c} L${c + Math.cos(a0) * R} ${c + Math.sin(a0) * R} A${R} ${R} 0 0 0 ${c + Math.cos(a1) * R} ${c + Math.sin(a1) * R} Z" fill="${AMBER}" fill-opacity="0.22"/>
<line x1="${c}" y1="${c}" x2="${c + Math.cos(a0) * R}" y2="${c + Math.sin(a0) * R}" stroke="${AMBER}" stroke-width="2.5"/>`;
    return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${rings}
<line x1="${c - R}" y1="${c}" x2="${c + R}" y2="${c}" stroke="#3B3220"/><line x1="${c}" y1="${c - R}" x2="${c}" y2="${c + R}" stroke="#3B3220"/>${wedge}${blips}
<circle cx="${c}" cy="${c}" r="6" fill="#E9E6DF"/></svg>`);
}

function tunnelSvg(width, height) {
    const cx = width / 2;
    const cy = height / 2;
    let frames = '';
    for (let i = 1; i <= 9; i++) {
        const k = (i / 9) ** 2.2;
        const w = width * k;
        const hh = height * k;
        frames += `<rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - hh / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${hh.toFixed(1)}" rx="${(4 + 18 * k).toFixed(1)}" fill="none" stroke="${ORANGE}" stroke-opacity="${(0.15 + 0.5 * (1 - i / 9)).toFixed(2)}" stroke-width="${(1 + i * 0.2).toFixed(1)}"/>`;
    }
    return svgUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<defs><radialGradient id="g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${ORANGE}" stop-opacity="0.6"/><stop offset="1" stop-color="${ORANGE}" stop-opacity="0"/></radialGradient></defs>
${frames}<circle cx="${cx}" cy="${cy}" r="80" fill="url(#g)"/><circle cx="${cx}" cy="${cy}" r="5" fill="#FFF4EE"/></svg>`);
}

const gradientText = (text, gradient, size, extra = {}) =>
    h(
        'div',
        {
            style: {
                display: 'flex',
                fontFamily: 'Anton',
                fontSize: size,
                lineHeight: 0.9,
                letterSpacing: 0,
                textTransform: 'uppercase',
                backgroundImage: gradient,
                backgroundClip: 'text',
                color: 'transparent',
                ...extra,
            },
        },
        text
    );

const label = (text, color = TEAL) =>
    h('div', { style: { display: 'flex', fontFamily: 'JetBrainsMono', fontSize: 20, letterSpacing: 4, color, textTransform: 'uppercase' } }, text);

const frame = ({ glow, art, children, footer }) =>
    h(
        'div',
        {
            style: {
                width: '100%',
                height: '100%',
                display: 'flex',
                position: 'relative',
                backgroundColor: INK,
                backgroundImage: glow,
                fontFamily: 'Inter',
                color: 'white',
            },
        },
        art,
        h(
            'div',
            { style: { position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', padding: '56px 64px' } },
            h(
                'div',
                { style: { display: 'flex', alignItems: 'center', gap: 16 } },
                h('img', { src: LOGO, width: 46, height: 46 }),
                h('div', { style: { display: 'flex', fontSize: 30, fontWeight: 600, letterSpacing: -0.5 } }, 'NetSepio')
            ),
            h('div', { style: { display: 'flex', flexDirection: 'column' } }, ...children),
            footer
        )
    );

const footerRow = (left, right, color = FOG) =>
    h(
        'div',
        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #16263A', paddingTop: 22 } },
        label(left, color),
        label(right, FOG)
    );

const TEAL_FOOTAGE = `linear-gradient(100deg, #8ff3e8 0%, #e6fffb 40%, ${ORANGE} 100%)`;
const SOFT_TEAL = 'linear-gradient(100deg, #5fe6d8 0%, #e6fffb 100%)';
const EMBER = `linear-gradient(100deg, ${ORANGE} 0%, #fff1e8 55%, #ff7e44 100%)`;
const AMBER_FOOTAGE = `linear-gradient(100deg, ${AMBER} 0%, #fff6dd 50%, #6cb8f0 100%)`;

let LOGO = '';

const cards = () => ({
    home: frame({
        glow: 'radial-gradient(circle at 80% 50%, rgba(10,34,48,1) 0%, rgba(4,9,21,0) 60%)',
        art: h('img', { src: globeSvg(620), width: 620, height: 620, style: { position: 'absolute', right: -90, top: 5 } }),
        children: [
            gradientText('Sovereignty', TEAL_FOOTAGE, 118),
            gradientText('Security', SOFT_TEAL, 118),
            gradientText('Privacy', TEAL_FOOTAGE, 118),
        ],
        footer: footerRow('Erebrus · Sotreus', 'netsepio.com'),
    }),
    erebrus: frame({
        glow: 'radial-gradient(circle at 78% 45%, rgba(255,107,53,0.22) 0%, rgba(4,9,21,0) 60%)',
        art: h('img', { src: tunnelSvg(760, 630), width: 760, height: 630, style: { position: 'absolute', right: -120, top: 0 } }),
        children: [
            label('A NetSepio product', ORANGE),
            gradientText('Erebrus', EMBER, 190, { marginTop: 14 }),
            h('div', { style: { display: 'flex', fontSize: 40, fontWeight: 600, marginTop: 18, letterSpacing: -1 } }, 'Private connectivity. Post-quantum ready.'),
        ],
        footer: footerRow('ML-KEM-768 + X25519 sealed tunnel keys', 'netsepio.com/erebrus', ORANGE),
    }),
    sotreus: frame({
        glow: 'radial-gradient(circle at 78% 45%, rgba(242,179,61,0.18) 0%, rgba(4,9,21,0) 60%)',
        art: h('img', { src: radarSvg(600), width: 600, height: 600, style: { position: 'absolute', right: -60, top: 15 } }),
        children: [
            label('A NetSepio product', AMBER),
            gradientText('Sotreus', AMBER_FOOTAGE, 190, { marginTop: 14 }),
            h('div', { style: { display: 'flex', fontSize: 40, fontWeight: 600, marginTop: 18, letterSpacing: -1 } }, 'Protect the self. Perceive the world.'),
        ],
        footer: footerRow('Situational awareness, privately yours', 'netsepio.com/sotreus', AMBER),
    }),
    mission: frame({
        glow: 'radial-gradient(circle at 85% 50%, rgba(10,34,48,1) 0%, rgba(4,9,21,0) 60%)',
        art: h('img', { src: globeSvg(560), width: 560, height: 560, style: { position: 'absolute', right: -160, top: 35, opacity: 0.85 } }),
        children: [
            label('Our mission'),
            h('div', { style: { display: 'flex', fontFamily: 'Anton', fontSize: 92, lineHeight: 0.95, textTransform: 'uppercase', marginTop: 18, maxWidth: 860 } }, 'Sovereignty is not a feature.'),
            gradientText('It is the foundation.', TEAL_FOOTAGE, 92, { lineHeight: 0.95 }),
        ],
        footer: footerRow('Sovereignty · Security · Privacy', 'netsepio.com/mission'),
    }),
    privacy: legalCard('Privacy', 'Policy', 'No cookies. No analytics. No trackers.', 'netsepio.com/privacy.html'),
    terms: legalCard('Terms of', 'Use', 'Plain rules for using netsepio.com.', 'netsepio.com/terms.html'),
});

/* Legal pages: the faint globe, a big two-part title, and the company name. */
function legalCard(first, second, line, url) {
    return frame({
        glow: 'radial-gradient(circle at 88% 50%, rgba(10,34,48,1) 0%, rgba(4,9,21,0) 60%)',
        art: h('img', { src: globeSvg(520), width: 520, height: 520, style: { position: 'absolute', right: -200, top: 55, opacity: 0.55 } }),
        children: [
            label('Legal · NetSepio LLC'),
            h(
                'div',
                { style: { display: 'flex', alignItems: 'baseline', gap: 28, marginTop: 18 } },
                h('div', { style: { display: 'flex', fontFamily: 'Anton', fontSize: 150, lineHeight: 0.9, textTransform: 'uppercase' } }, first),
                gradientText(second, TEAL_FOOTAGE, 150)
            ),
            h('div', { style: { display: 'flex', fontSize: 38, fontWeight: 600, marginTop: 22, letterSpacing: -1, color: '#E6EEF3' } }, line),
        ],
        footer: footerRow('Sovereignty · Security · Privacy', url),
    });
}

async function main() {
    LOGO = `data:image/png;base64,${read('public/images/Logo.png').toString('base64')}`;
    const fonts = [
        { name: 'Anton', data: read('node_modules/@fontsource/anton/files/anton-latin-400-normal.woff'), weight: 400, style: 'normal' },
        { name: 'Inter', data: read('node_modules/@fontsource/inter/files/inter-latin-600-normal.woff'), weight: 600, style: 'normal' },
        { name: 'JetBrainsMono', data: read('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff'), weight: 600, style: 'normal' },
    ];

    const outDir = path.join(root, 'public/images/og');
    fs.mkdirSync(outDir, { recursive: true });
    for (const [name, tree] of Object.entries(cards())) {
        const image = new ImageResponse(tree, { width: WIDTH, height: HEIGHT, fonts });
        const buffer = Buffer.from(await image.arrayBuffer());
        const outPath = path.join(outDir, `${name}.png`);
        fs.writeFileSync(outPath, buffer);
        console.log(`✓ OG image written to ${path.relative(root, outPath)} (${WIDTH}x${HEIGHT}, ${(buffer.length / 1024).toFixed(0)} KB)`);
    }
    // Older preview-image paths still cached by social platforms now show the current home card.
    for (const legacy of ['public/images/og-banner.png', 'public/assets/NetSepio_metadata_image.png']) {
        fs.copyFileSync(path.join(outDir, 'home.png'), path.join(root, legacy));
    }

    await writeIcons();
}

// App icons (mark on the void surface) and a PNG-in-ICO favicon
async function writeIcons() {
    const mark = `data:image/svg+xml;base64,${read('public/images/netsepio-mark.svg').toString('base64')}`;
    const render = async (tree, size) =>
        Buffer.from(await new ImageResponse(tree, { width: size, height: size }).arrayBuffer());
    const centered = (size, background, scale) =>
        h(
            'div',
            { style: { width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: background } },
            h('img', { src: mark, width: Math.round(size * scale), height: Math.round(size * scale) })
        );

    for (const size of [192, 512]) {
        fs.writeFileSync(path.join(root, `public/logo${size}.png`), await render(centered(size, VOID, 0.58), size));
    }

    const pngs = [];
    for (const size of [32, 64]) {
        pngs.push({ size, png: await render(centered(size, 'transparent', 1), size) });
    }
    const header = Buffer.alloc(6);
    header.writeUInt16LE(1, 2);
    header.writeUInt16LE(pngs.length, 4);
    let offset = 6 + pngs.length * 16;
    const entries = pngs.map(({ size, png }) => {
        const entry = Buffer.alloc(16);
        entry.writeUInt8(size, 0);
        entry.writeUInt8(size, 1);
        entry.writeUInt16LE(1, 4);
        entry.writeUInt16LE(32, 6);
        entry.writeUInt32LE(png.length, 8);
        entry.writeUInt32LE(offset, 12);
        offset += png.length;
        return entry;
    });
    fs.writeFileSync(path.join(root, 'public/favicon.ico'), Buffer.concat([header, ...entries, ...pngs.map((p) => p.png)]));
    console.log('✓ App icons and favicon written');
}

main().catch((err) => {
    console.error('OG banner generation failed:', err);
    process.exit(1);
});

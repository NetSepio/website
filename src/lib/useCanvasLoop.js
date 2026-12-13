'use client';

import { useEffect, useRef } from 'react';

/**
 * Drives a 2D canvas animation that fills the canvas's own box.
 *
 * - Scales for device pixel ratio (capped at 2) and follows resizes.
 * - Runs only while the canvas is on screen and the tab is visible.
 * - With prefers-reduced-motion, paints a single still frame.
 * - Optionally eases a pointer offset (-0.5..0.5) into `state.px` / `state.py`.
 *
 * `draw(ctx, state, time, dt)` is called every frame after the canvas is cleared.
 */
export function useCanvasLoop(canvasRef, draw, { pointer = false, stillTime = 4 } = {}) {
    const drawRef = useRef(draw);
    useEffect(() => {
        drawRef.current = draw;
    });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return undefined;

        let ctx = null;
        try {
            ctx = canvas.getContext('2d');
        } catch {
            ctx = null;
        }
        if (!ctx) return undefined;

        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
        const state = { w: 0, h: 0, px: 0, py: 0, tx: 0, ty: 0 };
        let raf = 0;
        let onScreen = true;
        let last = 0;
        let time = reduce ? stillTime : 0;

        const paint = (dt) => {
            ctx.clearRect(0, 0, state.w, state.h);
            drawRef.current(ctx, state, time, dt);
        };

        const tick = (now) => {
            raf = 0;
            const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
            last = now;
            time += dt;
            state.px += (state.tx - state.px) * 0.045;
            state.py += (state.ty - state.py) * 0.045;
            paint(dt);
            start();
        };

        function start() {
            if (raf || reduce || !onScreen || document.hidden) return;
            raf = requestAnimationFrame(tick);
        }

        const stop = () => {
            if (raf) cancelAnimationFrame(raf);
            raf = 0;
            last = 0;
        };

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            state.w = rect.width;
            state.h = rect.height;
            canvas.width = Math.max(1, Math.round(rect.width * dpr));
            canvas.height = Math.max(1, Math.round(rect.height * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (!raf) paint(0);
        };

        const onPointer = (e) => {
            state.tx = e.clientX / window.innerWidth - 0.5;
            state.ty = e.clientY / window.innerHeight - 0.5;
        };

        const onVisibility = () => (document.hidden ? stop() : start());

        resize();
        start();

        const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
        resizeObserver?.observe(canvas);

        const io = typeof IntersectionObserver !== 'undefined'
            ? new IntersectionObserver(([entry]) => {
                onScreen = entry.isIntersecting;
                if (onScreen) start();
                else stop();
            })
            : null;
        io?.observe(canvas);

        document.addEventListener('visibilitychange', onVisibility);
        if (pointer && !reduce) window.addEventListener('pointermove', onPointer, { passive: true });

        return () => {
            stop();
            resizeObserver?.disconnect();
            io?.disconnect();
            document.removeEventListener('visibilitychange', onVisibility);
            window.removeEventListener('pointermove', onPointer);
        };
    }, [canvasRef, pointer, stillTime]);
}

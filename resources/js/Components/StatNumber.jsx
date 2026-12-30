import { useEffect, useRef, useState } from 'react';

export default function StatNumber({ value, className = 'stat-number', style = {} }) {
    const elRef = useRef(null);
    const [display, setDisplay] = useState(value);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const originalText = String(value).trim();
        const match = originalText.match(/^([^\d.-]*)([\d,]+(?:\.\d+)?)(.*)$/);
        if (!match) {
            setDisplay(originalText);
            return;
        }

        const prefersReducedMotion =
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            setDisplay(originalText);
            return;
        }

        const [, prefix, rawNumber, suffix] = match;
        const target = parseFloat(rawNumber.replace(/,/g, ''));
        if (Number.isNaN(target)) {
            setDisplay(originalText);
            return;
        }

        const decimals = (rawNumber.split('.')[1] || '').length;
        const useGrouping = rawNumber.includes(',');

        const formatNum = (val) =>
            val.toLocaleString('en-US', {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
                useGrouping,
            });

        if (!hasAnimated.current) {
            setDisplay(`${prefix}${formatNum(0)}${suffix}`);
        }

        const runAnimation = () => {
            if (hasAnimated.current) return;
            hasAnimated.current = true;
            const duration = 1600;
            const startTime = performance.now();

            const step = (now) => {
                const progress = Math.min((now - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                if (progress < 1) {
                    setDisplay(`${prefix}${formatNum(target * eased)}${suffix}`);
                    requestAnimationFrame(step);
                } else {
                    setDisplay(originalText);
                }
            };

            requestAnimationFrame(step);
        };

        const el = elRef.current;
        if (!el || !('IntersectionObserver' in window)) {
            runAnimation();
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    runAnimation();
                    observer.disconnect();
                }
            },
            { threshold: 0.25 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [value]);

    return (
        <div ref={elRef} className={className} style={style}>
            {display}
        </div>
    );
}

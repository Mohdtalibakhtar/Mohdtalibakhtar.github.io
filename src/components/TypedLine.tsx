'use client';

import { useEffect, useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Text } from '@astryxdesign/core/Text';

const styles = stylex.create({
  wrap: {
    minHeight: 24,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  prompt: {
    color: 'var(--color-accent)',
  },
  cursor: {
    display: 'inline-block',
    width: 7,
    height: '1em',
    backgroundColor: 'var(--color-text-primary)',
    verticalAlign: 'text-bottom',
    animationName: 'blink',
    animationDuration: '1s',
    animationIterationCount: 'infinite',
  },
});

export default function TypedLine({ lines }: { lines: string[] }) {
  const [text, setText] = useState('');
  const idxRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    // Ensure keyframe exists once
    const id = 'ta-typed-kf';
    if (!document.getElementById(id)) {
      const s = document.createElement('style');
      s.id = id;
      s.innerHTML = '@keyframes blink{0%,50%{opacity:1}51%,100%{opacity:0}}';
      document.head.appendChild(s);
    }
    let t: number;
    const tick = () => {
      const current = lines[idxRef.current];
      if (deletingRef.current) {
        charRef.current -= 1;
        setText(current.slice(0, Math.max(0, charRef.current)));
      } else {
        charRef.current += 1;
        setText(current.slice(0, charRef.current));
      }
      let speed = deletingRef.current ? 28 : 65;
      if (!deletingRef.current && charRef.current === current.length) {
        speed = 1800;
        deletingRef.current = true;
      } else if (deletingRef.current && charRef.current === 0) {
        deletingRef.current = false;
        idxRef.current = (idxRef.current + 1) % lines.length;
        speed = 350;
      }
      t = window.setTimeout(tick, speed);
    };
    t = window.setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, [lines]);

  return (
    <div {...stylex.props(styles.wrap)}>
      <Text type="code" size="sm" color="primary">
        <span {...stylex.props(styles.prompt)}>$ </span>{text}
      </Text>
      <span {...stylex.props(styles.cursor)} aria-hidden />
    </div>
  );
}

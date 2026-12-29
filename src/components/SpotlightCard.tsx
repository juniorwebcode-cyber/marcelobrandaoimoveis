import React from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
}

/**
 * Cursor-tracking radial spotlight wrapper inspired by modern GitHub UI engineering kits.
 * Mutates only CSS custom properties directly on the DOM node for zero React re-renders.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(31, 78, 140, 0.11)',
  style,
  onPointerMove,
  ...rest
}) => {
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    onPointerMove?.(e);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`spotlight-surface ${className}`}
      style={{
        ['--spot-color' as string]: spotlightColor,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
};

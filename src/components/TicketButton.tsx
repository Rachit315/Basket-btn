import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

interface TicketButtonProps {
  text?: string;
  onClick?: () => void;
  width?: number;
  height?: number;
}

export const TicketButton: React.FC<TicketButtonProps> = ({
  text = "Enter the Game",
  onClick,
  width = 320,
  height = 88,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [animState, setAnimState] = useState<'idle' | 'shooting' | 'swooshed' | 'entered'>('idle');
  const [buttonTextState, setButtonTextState] = useState<string>(text);

  // Exact Path D matching Paper design SVG geometry
  const fullSvgPathD = "M2 0C2 3.314 4.686 6 8 6C11.314 6 14 3.314 14 0L18 0C18 3.314 20.686 6 24 6C27.314 6 30 3.314 30 0L34 0C34 3.314 36.686 6 40 6C43.314 6 46 3.314 46 0L50 0C50 3.314 52.686 6 56 6C59.314 6 62 3.314 62 0L66 0C66 3.314 68.686 6 72 6C75.314 6 78 3.314 78 0L82 0C82 3.314 84.686 6 88 6C91.314 6 94 3.314 94 0L98 0C98 3.314 100.686 6 104 6C107.314 6 110 3.314 110 0L114 0C114 3.314 116.686 6 120 6C123.314 6 126 3.314 126 0L130 0C130 3.314 132.686 6 136 6C139.314 6 142 3.314 142 0L146 0C146 3.314 148.686 6 152 6C155.314 6 158 3.314 158 0L162 0C162 3.314 164.686 6 168 6C171.314 6 174 3.314 174 0L178 0C178 3.314 180.686 6 184 6C187.314 6 190 3.314 190 0L194 0C194 3.314 196.686 6 200 6C203.314 6 206 3.314 206 0L210 0C210 3.314 212.686 6 216 6C219.314 6 222 3.314 222 0L226 0C226 3.314 228.686 6 232 6C235.314 6 238 3.314 238 0L242 0C242 3.314 244.686 6 248 6C251.314 6 254 3.314 254 0L258 0C258 3.314 260.686 6 264 6C267.314 6 270 3.314 270 0L274 0C274 3.314 276.686 6 280 6C283.314 6 286 3.314 286 0L290 0C290 3.314 292.686 6 296 6C299.314 6 302 3.314 302 0L306 0C306 3.314 308.686 6 312 6C315.314 6 318 3.314 318 0L320 0L320 6C316.686 6 314 8.686 314 12C314 15.314 316.686 18 320 18L320 22C316.686 22 314 24.686 314 28C314 31.314 316.686 34 320 34L320 38C316.686 38 314 40.686 314 44C314 47.314 316.686 50 320 50L320 54C316.686 54 314 56.686 314 60C314 63.314 316.686 66 320 66L320 70C316.686 70 314 72.686 314 76C314 79.314 316.686 82 320 82L320 88L318 88C318 84.686 315.314 82 312 82C308.686 82 306 84.686 306 88L302 88C302 84.686 299.314 82 296 82C292.686 82 290 84.686 290 88L286 88C286 84.686 283.314 82 280 82C276.686 82 274 84.686 274 88L270 88C270 84.686 267.314 82 264 82C260.686 82 258 84.686 258 88L254 88C254 84.686 251.314 82 248 82C244.686 82 242 84.686 242 88L238 88C238 84.686 235.314 82 232 82C228.686 82 226 84.686 226 88L222 88C222 84.686 219.314 82 216 82C212.686 82 210 84.686 210 88L206 88C206 84.686 203.314 82 200 82C196.686 82 194 84.686 194 88L190 88C190 84.686 187.314 82 184 82C180.686 82 178 84.686 178 88L174 88C174 84.686 171.314 82 168 82C164.686 82 162 84.686 162 88L158 88C158 84.686 155.314 82 152 82C148.686 82 146 84.686 146 88L142 88C142 84.686 139.314 82 136 82C132.686 82 130 84.686 130 88L126 88C126 84.686 123.314 82 120 82C116.686 82 114 84.686 114 88L110 88C110 84.686 107.314 82 104 82C100.686 82 98 84.686 98 88L94 88C94 84.686 91.314 82 88 82C84.686 82 82 84.686 82 88L78 88C78 84.686 75.314 82 72 82C68.686 82 66 84.686 66 88L62 88C62 84.686 59.314 82 56 82C52.686 82 50 84.686 50 88L46 88C46 84.686 43.314 82 40 82C36.686 82 34 84.686 34 88L30 88C30 84.686 27.314 82 24 82C20.686 82 18 84.686 18 88L14 88C14 84.686 11.314 82 8 82C4.686 82 2 84.686 2 88L0 88L0 82C3.314 82 6 79.314 6 76C6 72.686 3.314 70 0 70L0 66C3.314 66 6 63.314 6 60C6 56.686 3.314 54 0 54L0 50C3.314 50 6 47.314 6 44C6 40.686 3.314 38 0 38L0 34C3.314 34 6 31.314 6 28C6 24.686 3.314 22 0 22L0 18C3.314 18 6 15.314 6 12C6 8.686 3.314 6 0 6L0 0L2 0Z";

  // Assets fetched directly from Paper MCP
  const hoopImageUrl = "https://app.paper.design/file-assets/01KZXPFCM47Y7GJ1F0HKWN3DNJ/46AWWAK8H3WJJXXKVGC5X9PQ5X.png";
  const ballImageUrl = "https://app.paper.design/file-assets/01KZXPFCM47Y7GJ1F0HKWN3DNJ/1WG7N6ZG6N1R9W8ABJJZM1VDMV.png";

  const triggerClickAnimation = () => {
    if (animState !== 'idle') return;

    setAnimState('shooting');

    // Timeline Step 1: Swoosh through hoop in 3D perspective scale (650ms)
    setTimeout(() => {
      setAnimState('swooshed');
    }, 650);

    // Timeline Step 2: Ball plunges into button center & impact ripple (1150ms)
    setTimeout(() => {
      setAnimState('entered');
      setButtonTextState("SWOOSH! GAME UNLOCKED");
      
      confetti({
        particleCount: 75,
        spread: 85,
        origin: { x: 0.5, y: 0.5 },
        colors: ['#008BFF', '#00E5FF', '#FFD700', '#FFFFFF'],
      });

      if (onClick) onClick();
    }, 1150);

    // Timeline Step 3: Reset after 3.2 seconds so user can replay!
    setTimeout(() => {
      setAnimState('idle');
      setButtonTextState(text);
    }, 3200);
  };

  const showElements = isHovered || animState !== 'idle';

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      
      {/* Shockwave Ripple Burst when Ball Plunges Into Button */}
      <AnimatePresence>
        {animState === 'entered' && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0.9 }}
            animate={{ scale: 1.4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              inset: -10,
              borderRadius: '24px',
              border: '4px solid #00E5FF',
              boxShadow: '0 0 40px #008BFF',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
        )}
      </AnimatePresence>

      {/* 1. 3D Basketball (z-index 4: Foreground layer in front of button) */}
      <AnimatePresence>
        {showElements && (
          <motion.div
            key="basketball"
            initial={
              animState === 'idle'
                ? { scale: 0, opacity: 0, x: 40, y: -20, rotate: -30 }
                : false
            }
            animate={
              animState === 'shooting'
                ? {
                    // Parabolic arc shot + perspective shrinking from foreground (1.0) to stand rim distance (0.45)
                    x: [0, 160, 320],
                    y: [0, -160, -118],
                    scale: [1, 0.7, 0.45],
                    rotate: [0, 360, 720],
                  }
                : animState === 'swooshed' || animState === 'entered'
                ? {
                    // Swish through net and plunge into center of button
                    x: [320, 260, 210],
                    y: [-118, -45, 5],
                    scale: [0.45, 0.3, 0],
                    opacity: [1, 0.85, 0],
                    rotate: 1080,
                  }
                : {
                    // Hover floating state in foreground
                    scale: 1,
                    opacity: 1,
                    x: 0,
                    y: [0, -6, 0],
                    rotate: [-5, 5, -5],
                  }
            }
            exit={{ scale: 0, opacity: 0, x: 40, y: -20, rotate: -30 }}
            transition={
              animState === 'shooting'
                ? { duration: 0.65, ease: [0.33, 1, 0.68, 1] }
                : animState === 'swooshed' || animState === 'entered'
                ? { duration: 0.5, ease: 'easeIn' }
                : {
                    scale: { type: 'spring', stiffness: 450, damping: 18, mass: 0.6 },
                    x: { type: 'spring', stiffness: 450, damping: 18, mass: 0.6 },
                    opacity: { duration: 0.15 },
                    y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
                    rotate: { repeat: Infinity, duration: 2.5, ease: 'easeInOut' },
                  }
            }
            style={{
              position: 'absolute',
              width: '115px',
              height: '112px',
              left: '-62px',
              top: '39px',
              backgroundImage: `url(${ballImageUrl})`,
              backgroundPosition: '88.889% 41.667%',
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'round(107.826%, 0.5px)',
              pointerEvents: 'none',
              zIndex: 4,
            }}
          />
        )}
      </AnimatePresence>

      {/* 2. Top-Right 3D Basketball Stand/Hoop (z-index 3: IN FRONT of button!) */}
      <AnimatePresence>
        {showElements && (
          <motion.div
            key="basketball-hoop"
            initial={
              animState === 'idle'
                ? { scale: 0, opacity: 0, x: -40, y: 30, rotate: 30 }
                : false
            }
            animate={
              animState === 'swooshed'
                ? {
                    // Rim reaction bounce / shake when realistic sized ball hits the net
                    scale: [1, 1.2, 0.92, 1.06, 1],
                    rotate: [0, -12, 8, -4, 0],
                    y: [-4, 4, -2, 0],
                  }
                : {
                    // Hover floating state
                    scale: 1,
                    opacity: 1,
                    x: 0,
                    y: [0, -8, 0],
                    rotate: [5, -5, 5],
                  }
            }
            exit={{ scale: 0, opacity: 0, x: -40, y: 30, rotate: 30 }}
            transition={
              animState === 'swooshed'
                ? { duration: 0.5, ease: 'easeInOut' }
                : {
                    scale: { type: 'spring', stiffness: 450, damping: 18, mass: 0.6, delay: 0.04 },
                    x: { type: 'spring', stiffness: 450, damping: 18, mass: 0.6, delay: 0.04 },
                    opacity: { duration: 0.15 },
                    y: { repeat: Infinity, duration: 2.2, ease: 'easeInOut', delay: 0.2 },
                    rotate: { repeat: Infinity, duration: 2.7, ease: 'easeInOut', delay: 0.2 },
                  }
            }
            style={{
              position: 'absolute',
              width: '120px',
              height: '120px',
              right: '-45px',
              top: '-70px',
              backgroundImage: `url(${hoopImageUrl})`,
              backgroundPosition: '50%',
              backgroundSize: 'cover',
              pointerEvents: 'none',
              zIndex: 3,
            }}
          />
        )}
      </AnimatePresence>

      {/* 3. Main Stamp Button (z-index 2) */}
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={triggerClickAnimation}
        animate={
          animState === 'entered'
            ? {
                scale: [1, 0.92, 1.1, 0.98, 1],
                rotate: [0, -2, 2, 0],
              }
            : {}
        }
        whileHover={{ scale: animState === 'idle' ? 1.05 : 1 }}
        whileTap={{ scale: 0.94 }}
        transition={{
          type: 'spring',
          stiffness: 450,
          damping: 20,
          mass: 0.5,
        }}
        style={{
          alignItems: 'center',
          boxSizing: 'border-box',
          display: 'flex',
          gap: '10px',
          height: `${height}px`,
          overflow: 'visible',
          paddingBlock: '17px',
          paddingInline: '16px',
          position: 'relative',
          width: `${width}px`,
          cursor: 'pointer',
          userSelect: 'none',
          zIndex: 2,
          justifyContent: 'center',
        }}
      >
        {/* SVG Stamp Background Path */}
        <svg
          viewBox={`0 0 ${width} ${height}`}
          width={width}
          height={height}
          xmlns="http://www.w3.org/2000/svg"
          style={{
            width: `${width}px`,
            height: `${height}px`,
            position: 'absolute',
            left: '50%',
            top: '0px',
            overflow: 'visible',
            translate: '-50%',
          }}
        >
          <path
            d={fullSvgPathD}
            fillRule="nonzero"
            fill={animState === 'entered' ? '#00E5FF' : '#008BFF'}
            style={{ transition: 'fill 0.3s ease' }}
          />
        </svg>

        {/* Text Label */}
        <div
          style={{
            alignContent: 'center',
            boxSizing: 'border-box',
            color: animState === 'entered' ? '#0A0A0A' : '#FFFFFF',
            display: 'flex',
            flexShrink: '0',
            flexWrap: 'nowrap',
            whiteSpace: 'nowrap',
            fontFamily: '"Tanker-Regular", "Tanker", system-ui, sans-serif',
            fontSize: animState === 'entered' ? '28px' : '36px',
            justifyContent: 'center',
            lineHeight: '48px',
            position: 'relative',
            textAlign: 'center',
            width: 'max-content',
            margin: '0 auto',
            transition: 'color 0.3s ease, font-size 0.3s ease',
          }}
        >
          {buttonTextState}
        </div>
      </motion.div>

    </div>
  );
};

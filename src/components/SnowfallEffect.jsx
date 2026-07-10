"use client";

import React, { useEffect, useState } from 'react';
import Snowfall from 'react-snowfall';

const SnowfallEffect = () => {
  const [snowflakeImages, setSnowflakeImages] = useState(null);
  const [santaTop, setSantaTop] = useState('-100px');

  useEffect(() => {
    // --- 1. Snowflakes Setup ---
    const svg1 = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='24' height='24'%3E%3Cpath fill='%23aed9ff' d='M22 11h-2.17l1.24-2.14-1.73-1-1.76 3.05-2.88-1.66L16.42 6l-1.73-1-1.19 2.06V4h-2v3.06L10.31 5 8.58 6l1.72 3.25-2.88 1.66-1.76-3.05-1.73 1L5.17 11H3v2h2.17l-1.24 2.14 1.73 1 1.76-3.05 2.88 1.66-1.72 3.25L10.31 19l1.19-2.06V20h2v-3.06l1.19 2.06 1.73-1-1.72-3.25 2.88-1.66 1.76 3.05 1.73-1L18.83 13H21v-2z'/%3E%3C/svg%3E";
    const svg2 = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='24' height='24'%3E%3Cpath fill='%23aed9ff' d='M12 2L9.1 8.6 2 9.8l5.5 4.8L5.9 22 12 18.3 18.1 22l-1.6-7.4 5.5-4.8-7.1-1.2z'/%3E%3C/svg%3E";
    
    const img1 = new Image();
    const img2 = new Image();
    let loadedCount = 0;
    const handleLoad = () => {
        loadedCount++;
        if (loadedCount === 2) setSnowflakeImages([img1, img2]);
    };
    img1.onload = handleLoad;
    img2.onload = handleLoad;
    img1.src = svg1;
    img2.src = svg2;

    // --- 2. Positioning Logic ---
    const randomSantaTop = Math.floor(Math.random() * (75 - 20 + 1) + 20) + '%';
    setSantaTop(randomSantaTop);

  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9998 }}>
      
      {/* Snowfall Layer (Ye mobile pe bhi dikhega kyunki user ne mana nahi kiya) */}
      {snowflakeImages && (
          <Snowfall
            images={snowflakeImages}
            snowflakeCount={40}
            radius={[5, 15]}
            speed={[0.5, 2.0]}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
          />
      )}

      {/* --- LEFT BOTTOM: Tree with Gifts Fixed (Added 'desktop-only' class) --- */}
      {/* <div className="float-animation desktop-only" style={{
          position: 'fixed',
          left: '20px',
          bottom: '20px',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          filter: 'drop-shadow(0 0 5px rgba(0,0,0,0.2))'
      }}> */}
          {/* Tree */}
          {/* <span style={{ fontSize: '3.5rem', marginBottom: '-15px', zIndex: 2 }}>🎄</span> */}
          
          {/* Gifts Row */}
          {/* <div style={{ display: 'flex', gap: '2px' }}>
            <span style={{ fontSize: '1.8rem' }}>🎁</span>
            <span style={{ fontSize: '1.5rem' }}>🎁</span>
          </div>
      </div> */}


      {/* --- RIGHT SIDE: Santa (Added 'desktop-only' class) --- */}
      {/* <div className="float-animation desktop-only" style={{
          position: 'fixed',
          right: '20px',
          bottom: '100px', 
          zIndex: 9999,
          fontSize: '3.5rem',
          filter: 'drop-shadow(0 0 5px rgba(0,0,0,0.2))',
          animationDelay: '1s'
      }}>
          🎅
      </div> */}

      {/* <style jsx>{`
        .float-animation {
          animation: float 3s ease-in-out infinite;
        } */}
        
        {/* /* --- MOBILE VIEW CONTROL --- */}
        {/* @media (max-width: 768px) {
          .desktop-only {
            display: none !important;
          }
        } */}

        {/* @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
      `}</style> */}
    </div>
  );
};

export default SnowfallEffect;
import React, { useEffect, useState } from "react";

const AnimatedBackground = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(20px, -20px);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.4;
          }
          50% {
            opacity: 0.6;
          }
        }

        .bg-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          will-change: transform;
        }

        .bg-gradient-subtle {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.02) 0%, transparent 70%);
          pointer-events: none;
        }

        .dark .bg-gradient-subtle {
          background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.03) 0%, transparent 70%);
        }

        .bg-noise {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E");
          opacity: 0.5;
          pointer-events: none;
        }

        .dark .bg-noise {
          opacity: 0.3;
        }
      `}</style>

      <div className="fixed top-0 left-0 w-full h-screen overflow-hidden -z-10 pointer-events-none bg-white dark:bg-black">
        
        {/* Subtle gradient orbs */}
        {isMounted && (
          <>
            <div
              className="bg-orb"
              style={{
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(0, 0, 0, 0.03) 0%, transparent 70%)',
                top: '10%',
                left: '10%',
                animation: 'float 20s ease-in-out infinite',
              }}
            />

            <div
              className="bg-orb"
              style={{
                width: '400px',
                height: '400px',
                background: 'radial-gradient(circle, rgba(0, 0, 0, 0.02) 0%, transparent 70%)',
                bottom: '15%',
                right: '15%',
                animation: 'float 25s ease-in-out infinite',
                animationDelay: '5s',
              }}
            />

            <div
              className="bg-orb dark:hidden"
              style={{
                width: '350px',
                height: '350px',
                background: 'radial-gradient(circle, rgba(0, 0, 0, 0.015) 0%, transparent 70%)',
                top: '50%',
                right: '20%',
                animation: 'float 30s ease-in-out infinite',
                animationDelay: '10s',
              }}
            />

            {/* Dark mode orbs */}
            <div
              className="bg-orb hidden dark:block"
              style={{
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(255, 255, 255, 0.02) 0%, transparent 70%)',
                top: '10%',
                left: '10%',
                animation: 'float 20s ease-in-out infinite',
              }}
            />

            <div
              className="bg-orb hidden dark:block"
              style={{
                width: '400px',
                height: '400px',
                background: 'radial-gradient(circle, rgba(255, 255, 255, 0.015) 0%, transparent 70%)',
                bottom: '15%',
                right: '15%',
                animation: 'float 25s ease-in-out infinite',
                animationDelay: '5s',
              }}
            />
          </>
        )}

        {/* Subtle gradient overlay */}
        <div className="bg-gradient-subtle" />

        {/* Minimal noise texture */}
        <div className="bg-noise" />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.015) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.015) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            opacity: 0.5,
          }}
        />

        {/* Dark mode grid */}
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            opacity: 0.5,
          }}
        />

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white dark:from-black to-transparent" />
      </div>
    </>
  );
};

export default AnimatedBackground;
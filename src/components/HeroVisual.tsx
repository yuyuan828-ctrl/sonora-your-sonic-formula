const HeroVisual = () => {
  return (
    <div className="relative w-[480px] h-[480px] flex items-center justify-center">
      {/* Deep atmospheric haze */}
      <div className="absolute inset-0 rounded-full bg-gold/[0.02] blur-[80px]" />

      {/* Soft resonance fields — asymmetric, layered */}
      <div
        className="absolute inset-[-5%] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(ellipse at 35% 40%, hsl(40 60% 55% / 0.05), transparent 65%)',
          animation: 'pulse-glow 10s ease-in-out infinite',
        }}
      />
      <div
        className="absolute inset-[5%] rounded-full opacity-50"
        style={{
          background: 'radial-gradient(ellipse at 60% 55%, hsl(40 50% 72% / 0.04), transparent 60%)',
          animation: 'pulse-glow 12s ease-in-out infinite 3s',
        }}
      />
      <div
        className="absolute inset-[12%] rounded-full opacity-35"
        style={{
          background: 'radial-gradient(ellipse at 45% 35%, hsl(40 70% 38% / 0.06), transparent 55%)',
          animation: 'pulse-glow 8s ease-in-out infinite 1.5s',
        }}
      />

      {/* Fluid wave forms — organic, non-circular */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.35]" viewBox="0 0 480 480" fill="none">
        <path
          d="M240 60 C340 90, 400 170, 410 240 C420 310, 370 390, 280 420 C190 450, 90 400, 70 300 C50 200, 120 80, 240 60Z"
          stroke="hsl(40 60% 55% / 0.08)"
          strokeWidth="0.6"
          style={{ animation: 'pulse-glow 11s ease-in-out infinite' }}
        />
        <path
          d="M240 100 C320 120, 370 190, 375 250 C380 310, 340 370, 270 385 C200 400, 120 360, 105 280 C90 200, 150 110, 240 100Z"
          stroke="hsl(40 50% 72% / 0.07)"
          strokeWidth="0.5"
          style={{ animation: 'pulse-glow 9s ease-in-out infinite 2s' }}
        />
        <path
          d="M240 140 C300 155, 345 200, 350 250 C355 300, 320 345, 265 358 C210 370, 145 340, 135 275 C125 210, 170 148, 240 140Z"
          stroke="hsl(40 60% 55% / 0.06)"
          strokeWidth="0.4"
          style={{ animation: 'pulse-glow 13s ease-in-out infinite 4s' }}
        />
      </svg>

      {/* Floating luminous particles — scattered, organic */}
      <div className="absolute w-1.5 h-1.5 rounded-full bg-gold/25 blur-[2px]"
        style={{ top: '15%', left: '28%', animation: 'float 9s ease-in-out infinite' }} />
      <div className="absolute w-1 h-1 rounded-full bg-gold-light/20 blur-[1px]"
        style={{ top: '72%', left: '62%', animation: 'float 11s ease-in-out infinite 2.5s' }} />
      <div className="absolute w-1 h-1 rounded-full bg-gold/15 blur-[1px]"
        style={{ top: '32%', right: '18%', animation: 'float 13s ease-in-out infinite 5s' }} />
      <div className="absolute w-0.5 h-0.5 rounded-full bg-gold-light/30"
        style={{ bottom: '28%', left: '22%', animation: 'float 10s ease-in-out infinite 1.5s' }} />
      <div className="absolute w-0.5 h-0.5 rounded-full bg-gold/20"
        style={{ top: '55%', right: '25%', animation: 'float 12s ease-in-out infinite 3.5s' }} />

      {/* The Core — translucent, layered, forming */}
      <div className="relative w-48 h-48 animate-float">
        {/* Deep ambient glow behind core */}
        <div className="absolute -inset-20 rounded-full bg-gold/[0.05] blur-[60px]" />
        <div className="absolute -inset-12 rounded-full bg-gold/[0.03] blur-[40px]"
          style={{ animation: 'pulse-glow 6s ease-in-out infinite 1s' }} />

        {/* Outer translucent shell */}
        <div className="absolute -inset-6 rounded-full border border-gold/[0.05] bg-gold/[0.01] blur-[2px]" />

        {/* Main glass form — organic shape via border-radius */}
        <div
          className="relative w-full h-full overflow-hidden border border-gold/[0.12] backdrop-blur-md"
          style={{
            borderRadius: '42% 58% 55% 45% / 48% 40% 60% 52%',
            background: `
              radial-gradient(ellipse at 30% 25%, hsl(40 60% 55% / 0.14), transparent 50%),
              radial-gradient(ellipse at 70% 70%, hsl(40 70% 38% / 0.10), transparent 50%),
              radial-gradient(ellipse at 50% 50%, hsl(40 50% 72% / 0.04), transparent 65%),
              radial-gradient(circle at 50% 50%, hsl(220 18% 8% / 0.4), transparent 70%)
            `,
            boxShadow: `
              0 0 80px hsl(40 80% 50% / 0.06),
              inset 0 0 50px hsl(40 60% 55% / 0.05),
              inset 0 0 100px hsl(40 70% 38% / 0.03)
            `,
          }}
        >
          {/* Internal flowing light layers */}
          <div
            className="absolute w-[130%] h-[130%] -left-[15%] -top-[15%] opacity-50"
            style={{
              borderRadius: '40% 60% 55% 45% / 50% 45% 55% 50%',
              background: 'radial-gradient(ellipse at 25% 20%, hsl(40 50% 72% / 0.22), transparent 45%)',
              animation: 'pulse-glow 7s ease-in-out infinite',
            }}
          />
          <div
            className="absolute w-[110%] h-[110%] -left-[5%] -top-[5%] opacity-35"
            style={{
              borderRadius: '55% 45% 50% 50% / 45% 55% 45% 55%',
              background: 'radial-gradient(ellipse at 65% 60%, hsl(40 60% 55% / 0.18), transparent 40%)',
              animation: 'pulse-glow 9s ease-in-out infinite 2.5s',
            }}
          />
          <div
            className="absolute w-[90%] h-[90%] left-[5%] top-[5%] opacity-25"
            style={{
              borderRadius: '50% 50% 45% 55% / 55% 50% 50% 45%',
              background: 'radial-gradient(ellipse at 45% 50%, hsl(40 70% 38% / 0.15), transparent 50%)',
              animation: 'pulse-glow 6s ease-in-out infinite 4s',
            }}
          />

          {/* Top caustic highlight */}
          <div
            className="absolute top-4 left-7 w-14 h-8 rotate-[-30deg] opacity-40"
            style={{
              borderRadius: '50%',
              background: 'radial-gradient(ellipse, hsl(40 50% 72% / 0.25), transparent 70%)',
              filter: 'blur(8px)',
            }}
          />

          {/* Subtle edge reflection */}
          <div
            className="absolute bottom-5 right-5 w-8 h-5 rotate-[20deg] opacity-20"
            style={{
              borderRadius: '50%',
              background: 'radial-gradient(ellipse, hsl(40 60% 55% / 0.2), transparent 70%)',
              filter: 'blur(5px)',
            }}
          />
        </div>
      </div>

      {/* Soft resonance ripples — organic shapes */}
      <div
        className="absolute inset-[25%] border border-gold/[0.03]"
        style={{
          borderRadius: '45% 55% 50% 50% / 50% 45% 55% 50%',
          animation: 'pulse-glow 8s ease-in-out infinite 0.5s',
        }}
      />
      <div
        className="absolute inset-[18%] border border-gold/[0.02]"
        style={{
          borderRadius: '55% 45% 48% 52% / 48% 52% 48% 52%',
          animation: 'pulse-glow 10s ease-in-out infinite 2.5s',
        }}
      />
    </div>
  );
};

export default HeroVisual;

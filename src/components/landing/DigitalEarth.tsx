export function DigitalEarth() {
  return (
    <div className="relative mx-auto flex w-full max-w-[520px] items-center justify-center py-4">
      {/* Deep Atmospheric Emerald & Cyan Halo */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.28)_0%,rgba(34,211,238,0.16)_45%,transparent_72%)] blur-[48px] sm:h-[440px] sm:w-[440px]"
      />

      {/* Earth + Delicate Multi-Axis Orbital Arcs */}
      <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[410px] sm:w-[410px]">
        {/* Curved Orbital Network Arcs (SVG overlay) */}
        <svg
          viewBox="0 0 420 420"
          className="animate-orbit-slow pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="arcGlow1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#34d399" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#67e8f9" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="arcGlow2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.5" />
              <stop offset="60%" stopColor="#22d3ee" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>

          <ellipse
            cx="210"
            cy="210"
            rx="192"
            ry="118"
            transform="rotate(-24 210 210)"
            fill="none"
            stroke="url(#arcGlow1)"
            strokeWidth="1.25"
          />
          <ellipse
            cx="210"
            cy="210"
            rx="198"
            ry="102"
            transform="rotate(32 210 210)"
            fill="none"
            stroke="url(#arcGlow2)"
            strokeWidth="1.1"
          />
          <ellipse
            cx="210"
            cy="210"
            rx="178"
            ry="152"
            transform="rotate(72 210 210)"
            fill="none"
            stroke="rgba(167, 243, 208, 0.18)"
            strokeWidth="1"
          />
        </svg>

        {/* Illuminated Earth Sphere */}
        <div className="relative h-[246px] w-[246px] overflow-hidden rounded-full border border-emerald-200/30 bg-[radial-gradient(circle_at_30%_28%,#2b7a78_0%,#154c54_36%,#0a262c_68%,#030b0d_100%)] shadow-[0_0_80px_-10px_rgba(52,211,153,0.45),0_0_40px_-8px_rgba(34,211,238,0.35),inset_-34px_-28px_60px_rgba(0,0,0,0.85),inset_16px_14px_38px_rgba(167,243,208,0.28)] sm:h-[315px] sm:w-[315px]">
          <svg
            viewBox="0 0 320 320"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="oceanDepth" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#1e6f78" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#0d3b42" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#030a0c" stopOpacity="0.92" />
              </radialGradient>
              <linearGradient id="continentLush" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5ea87b" stopOpacity="0.82" />
                <stop offset="55%" stopColor="#2f6f55" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#163c2e" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient id="continentArid" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8fa878" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#3d6149" stopOpacity="0.7" />
              </linearGradient>
            </defs>

            <rect width="320" height="320" fill="url(#oceanDepth)" />

            {/* Stylized Continents */}
            <path
              d="M52,72 C74,48 122,42 146,60 C166,75 152,108 134,126 C118,142 114,158 100,156 C82,152 62,134 50,114 C40,98 40,84 52,72 Z"
              fill="url(#continentLush)"
            />
            <path
              d="M96,86 C110,78 126,82 132,96 C124,108 104,110 96,98 Z"
              fill="url(#continentArid)"
            />
            <path
              d="M126,162 C154,154 188,170 198,198 C206,222 184,264 162,276 C144,284 134,254 130,228 C126,204 110,170 126,162 Z"
              fill="url(#continentLush)"
            />
            <path
              d="M204,68 C236,54 274,72 288,104 C298,128 282,158 256,162 C234,166 210,144 198,120 C188,98 184,78 204,68 Z"
              fill="url(#continentLush)"
            />
            <path
              d="M224,182 C252,174 278,192 276,218 C274,242 248,256 228,244 C212,234 206,190 224,182 Z"
              fill="url(#continentArid)"
            />

            {/* Subtle latitude/longitude arcs */}
            <ellipse
              cx="160"
              cy="160"
              rx="156"
              ry="48"
              fill="none"
              stroke="rgba(167, 243, 208, 0.14)"
              strokeWidth="0.9"
            />
            <ellipse
              cx="160"
              cy="160"
              rx="148"
              ry="96"
              fill="none"
              stroke="rgba(103, 232, 249, 0.12)"
              strokeWidth="0.9"
            />
            <ellipse
              cx="160"
              cy="160"
              rx="64"
              ry="156"
              fill="none"
              stroke="rgba(167, 243, 208, 0.12)"
              strokeWidth="0.9"
            />

            {/* City / Sensor Night Lights */}
            <circle cx="96" cy="96" r="1.8" fill="#fef08a" opacity="0.9" />
            <circle cx="114" cy="108" r="1.4" fill="#fde047" opacity="0.85" />
            <circle cx="132" cy="92" r="1.6" fill="#fef08a" opacity="0.9" />
            <circle cx="154" cy="192" r="1.7" fill="#67e8f9" opacity="0.9" />
            <circle cx="176" cy="216" r="1.5" fill="#fef08a" opacity="0.85" />
            <circle cx="232" cy="106" r="1.8" fill="#fef08a" opacity="0.9" />
            <circle cx="256" cy="124" r="1.4" fill="#67e8f9" opacity="0.85" />
          </svg>

          {/* Atmospheric Specular Rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_28px_rgba(103,232,249,0.35)] ring-1 ring-inset ring-emerald-200/35"
          />
        </div>
      </div>
    </div>
  );
}

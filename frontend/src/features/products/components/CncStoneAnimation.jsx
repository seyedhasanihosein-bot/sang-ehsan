import './cnc-stone-animation.css';

function CncStoneAnimation() {
  return (
    <div className="cnc-scene" aria-hidden="true">
      <svg className="cnc-scene__svg" viewBox="0 0 760 510" role="presentation">
        <defs>
          <linearGradient id="cnc-marble-top" x1="0" y1="0" x2=".92" y2=".82">
            <stop stopColor="#fbf3e5" />
            <stop offset=".42" stopColor="#e9decc" />
            <stop offset="1" stopColor="#d5c4aa" />
          </linearGradient>
          <linearGradient id="cnc-marble-edge" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#d6c6ad" />
            <stop offset=".28" stopColor="#b9a68b" />
            <stop offset="1" stopColor="#857560" />
          </linearGradient>
          <linearGradient id="cnc-steel" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#f4f2eb" />
            <stop offset=".12" stopColor="#aeb3b1" />
            <stop offset=".27" stopColor="#f5f3ed" />
            <stop offset=".48" stopColor="#737a7b" />
            <stop offset=".65" stopColor="#d9dcd7" />
            <stop offset=".83" stopColor="#777d7d" />
            <stop offset="1" stopColor="#343b3e" />
          </linearGradient>
          <linearGradient id="cnc-steel-side" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#22292c" />
            <stop offset=".28" stopColor="#8d9391" />
            <stop offset=".56" stopColor="#d8dad5" />
            <stop offset=".78" stopColor="#555d60" />
            <stop offset="1" stopColor="#262d30" />
          </linearGradient>
          <radialGradient id="cnc-blade" cx="34%" cy="25%" r="78%">
            <stop stopColor="#e4e5df" />
            <stop offset=".18" stopColor="#8c9290" />
            <stop offset=".34" stopColor="#d9dbd5" />
            <stop offset=".51" stopColor="#596164" />
            <stop offset=".67" stopColor="#bcc1bd" />
            <stop offset=".84" stopColor="#555c5e" />
            <stop offset="1" stopColor="#22292c" />
          </radialGradient>
          <pattern id="cnc-brushed" width="5" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(13)">
            <path d="M0 .5h5M0 3h5M0 6h5" stroke="#fff" strokeOpacity=".22" strokeWidth=".55" />
            <path d="M0 1.5h5M0 5h5" stroke="#202629" strokeOpacity=".14" strokeWidth=".45" />
          </pattern>
          <filter id="cnc-soft-shadow" x="-30%" y="-60%" width="160%" height="230%">
            <feGaussianBlur stdDeviation="15" />
          </filter>
          <filter id="cnc-contact-shadow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        <clipPath id="cnc-slab-top-clip">
            <path d="M72 269 647 241 700 390 122 431Z" />
          </clipPath>
          <linearGradient id="cnc-worker-coat" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#555653" />
            <stop offset="1" stopColor="#202322" />
          </linearGradient>
        </defs>

        {/* Warm ambient light and soft grounding shadow */}
        <ellipse cx="393" cy="429" rx="292" ry="30" fill="#574a38" opacity=".22" filter="url(#cnc-soft-shadow)" />
        <ellipse cx="383" cy="418" rx="235" ry="17" fill="#f2dfbd" opacity=".22" />

        {/* Engineer observing from behind the machine's guarded work area. */}
        <g className="cnc-engineer" opacity=".9" aria-hidden="true">
          <path d="M675 173c-13 0-23 11-23 25v18h45v-18c0-14-9-25-22-25Z" fill="#c4a15e" />
          <path d="M649 197c1-16 12-27 27-27 15 0 26 11 27 27Z" fill="#d5b36e" />
          <path d="M673 197h30v10h-30Z" fill="#aa884b" />
          <path d="M659 212c4-5 10-8 17-8 13 0 23 10 23 23v17h-43v-20c0-5 1-9 3-12Z" fill="#b28c61" />
          <path d="m650 245 44 2 16 91h-77Z" fill="url(#cnc-worker-coat)" stroke="#858174" strokeOpacity=".55" />
          <path d="m659 247 13 5 7 86h-13Z" fill="#c3a15d" opacity=".78" />
          <path d="m643 262-13 55 10 4 22-46m31-7 17 43-9 5-23-32" fill="none" stroke="#a58a68" strokeWidth="10" strokeLinecap="round" />
          <path d="m650 334-4 69h15l11-66m12 0 8 66h15l-2-70" fill="#292c2a" />
          <path d="m642 401 22 1 2 9h-29c0-5 2-8 5-10Zm40 0 20-1 5 10h-28Z" fill="#b59663" />
          <path d="M634 315h12m48-5 12-4" stroke="#d9c59d" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Thick stone slab: top, beveled front edge, and dark underside */}
        <path d="m122 431 578-41 5 23-580 47Z" fill="#796d59" opacity=".8" />
        <path d="m72 269 575-28 53 149-578 41Z" fill="url(#cnc-marble-top)" stroke="#bca98d" strokeWidth="1.5" />
        <path d="m122 431 578-41 5 15-580 43Z" fill="url(#cnc-marble-edge)" stroke="#897a62" strokeWidth="1" />
        <path d="m127 435 576-41" stroke="#fbf1df" strokeOpacity=".58" strokeWidth="2" />
        <g clipPath="url(#cnc-slab-top-clip)" fill="none" strokeLinecap="round">
          <path d="M42 304c63-25 98 12 155-7 41-14 59-42 111-31 39 8 59 27 105 15 51-13 85-46 144-39 45 5 67 19 131-13" stroke="#9e8d74" strokeOpacity=".47" strokeWidth="5" />
          <path d="M49 314c68-22 100 12 150-4 43-14 68-37 106-29 45 10 63 30 109 17 55-15 82-42 137-35 57 7 77 14 132-11" stroke="#fffaf0" strokeOpacity=".82" strokeWidth="2" />
          <path d="M65 352c48-17 82-2 115-18 39-20 67-43 108-33 37 9 70 39 112 27 50-15 80-47 136-41 54 6 84 19 135-6" stroke="#ad9b80" strokeOpacity=".43" strokeWidth="4" />
          <path d="M67 361c50-15 82 2 115-13 42-19 68-39 105-29 43 12 72 36 114 23 51-16 85-43 134-37 58 7 84 18 131-5" stroke="#fff9ed" strokeOpacity=".79" strokeWidth="2" />
          <path d="M92 405c45-22 73-5 108-23s58-40 96-31c42 10 69 35 108 24 46-13 81-39 125-35 52 4 80 15 137-9" stroke="#a18f74" strokeOpacity=".42" strokeWidth="4" />
          <path d="m220 259 15 32-19 22m113-69 17 34-15 25m142-94-15 38 22 18m120-64-12 28 17 13m-314 79 14 31m305-84 15 33" stroke="#fff9ee" strokeOpacity=".56" strokeWidth="2" />
          <path d="M213 340c58-4 117-8 178-12 43-3 83-6 122-9" className="cnc-cut-line" pathLength="1" stroke="#534737" strokeOpacity=".82" strokeWidth="2.8" />
          <path d="M213 337c58-4 117-8 178-12 43-3 83-6 122-9" className="cnc-cut-highlight" pathLength="1" stroke="#fff4dc" strokeWidth=".8" />
        </g>

        {/* Fixed gantry rail, with perspective depth and machined edges */}
        <path d="m60 70 598-25 22 13-598 29Z" fill="#292f31" />
        <path d="m60 62 598-25 22 13-598 29Z" fill="url(#cnc-steel)" stroke="#353c3e" strokeWidth="1.5" />
        <path d="m76 64 566-24 8 5-566 24Z" fill="url(#cnc-brushed)" opacity=".8" />
        <path d="m60 70 620-12v12L60 82Z" fill="url(#cnc-steel-side)" />
        <path d="m61 80 619-12" stroke="#e5e2d8" strokeOpacity=".7" strokeWidth="1.4" />
        <path d="m107 81 12 162m514-173-10 159" stroke="#303739" strokeWidth="10" opacity=".65" />
        <path d="m110 81 11 162m509-173-10 159" stroke="url(#cnc-steel)" strokeWidth="5" />
        <path d="m108 84 11 158m511-171-10 157" stroke="#fff" strokeOpacity=".42" strokeWidth="1" />

        {/* Moving carriage, spindle, water and blade; gantry remains stationary */}
        <g className="cnc-head">
          <path d="m292 76 128-5 17 10-128 6Z" fill="#1e2528" />
          <path d="m294 68 126-5 17 9-128 6Z" fill="url(#cnc-steel)" stroke="#353c3f" strokeWidth="1.4" />
          <path d="m300 69 111-4 11 5-112 5Z" fill="url(#cnc-brushed)" />
          <path d="m304 77 116-5v27l-116 5Z" fill="url(#cnc-steel-side)" stroke="#2c3335" strokeWidth="1.2" />
          <path d="m317 81 90-4v13l-90 4Z" fill="url(#cnc-steel)" opacity=".9" />
          <circle cx="326" cy="70" r="2.5" fill="#c5a46a" />
          <circle cx="404" cy="67" r="2.5" fill="#c5a46a" />
          <path d="m334 99 56-2 6 76-57 2Z" fill="#252c2f" />
          <path d="m340 101 46-2 4 65-47 2Z" fill="url(#cnc-steel-side)" stroke="#303739" strokeWidth="1.2" />
          <path d="m347 107 31-1 2 48-31 1Z" fill="url(#cnc-brushed)" opacity=".8" />
          <path d="m353 161 28-1 3 42-29 2Z" fill="url(#cnc-steel)" stroke="#303739" strokeWidth="1" />
          <path d="m361 198 18-1 2 22-18 1Z" fill="#747b7b" />
          <path d="m364 215 13-1 3 12-14 1Z" fill="#242b2e" />

          {/* Dark outer rim gives the disc a real steel thickness */}
          <g className="cnc-wheel-group">
            <ellipse cx="365" cy="281" rx="69" ry="67" fill="#242a2d" stroke="#111719" strokeWidth="3" />
            <ellipse cx="365" cy="278" rx="64" ry="63" fill="url(#cnc-blade)" stroke="#d2d4ce" strokeWidth="2" />
            <ellipse cx="365" cy="278" rx="64" ry="63" fill="url(#cnc-brushed)" />
            <ellipse cx="365" cy="278" rx="51" ry="50" fill="none" stroke="#252c2f" strokeWidth="2" />
            <ellipse cx="365" cy="278" rx="44" ry="43" fill="none" stroke="#e5e5dd" strokeOpacity=".62" strokeWidth="1.4" />
            <ellipse cx="365" cy="278" rx="35" ry="34" fill="url(#cnc-steel-side)" stroke="#22292b" strokeWidth="2" />
            <ellipse cx="365" cy="278" rx="22" ry="21" fill="url(#cnc-steel)" stroke="#d7d9d2" strokeWidth="2" />
            <ellipse cx="365" cy="278" rx="8" ry="8" fill="#343b3e" stroke="#f0eee5" strokeWidth="2" />
            <path d="M365 218v12m0 96v12m62-60h-12m-100 0h-12m44-44 9 9m70 70 9 9m0-88-9 9m-70 70-9 9" stroke="#f5f3ec" strokeOpacity=".58" strokeWidth="1.5" />
          </g>

          <ellipse className="cnc-contact-shadow" cx="365" cy="337" rx="27" ry="7" fill="#30291f" opacity=".5" filter="url(#cnc-contact-shadow)" />
          <g className="cnc-water">
            <path d="M352 333c-5 8-5 12 0 14 5-2 5-6 0-14Zm15-1c-4 6-4 9 0 11 4-2 4-5 0-11Zm14 4c-4 6-4 9 0 11 4-2 4-5 0-11Z" fill="#9bb9bd" fillOpacity=".8" />
            <circle cx="359" cy="348" r="1.6" fill="#edf5f0" />
            <circle cx="379" cy="350" r="1.2" fill="#edf5f0" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default CncStoneAnimation;

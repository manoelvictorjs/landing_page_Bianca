interface Props {
  className?: string;
}

/**
 * Fundo orgânico do Hero: formas líquidas em azul, arcos dourados,
 * ramo botânico, estrela e esfera. ViewBox 1280x715 (desktop).
 */
export const HeroBackdrop = ({ className = '' }: Props) => (
  <svg
    viewBox="0 0 1280 715"
    preserveAspectRatio="xMidYMid slice"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id="hero-blue" x1="720" y1="0" x2="1280" y2="700" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#86AECF" />
        <stop offset="0.45" stopColor="#5B8BB5" />
        <stop offset="0.8" stopColor="#3F6A92" />
        <stop offset="1" stopColor="#2B5076" />
      </linearGradient>
      <linearGradient id="hero-wave" x1="0" y1="632" x2="394" y2="715" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#9EC1DE" />
        <stop offset="0.45" stopColor="#7BA4C6" />
        <stop offset="1" stopColor="#3F6A92" />
      </linearGradient>
      <radialGradient id="hero-sphere" cx="0.35" cy="0.28" r="0.85">
        <stop offset="0" stopColor="#B4CFE6" />
        <stop offset="0.4" stopColor="#6E9BC2" />
        <stop offset="1" stopColor="#2E5880" />
      </radialGradient>
    </defs>

    {/* Forma líquida principal (direita) */}
    <path
      fill="url(#hero-blue)"
      d="M782,0
         C 752,38 705,72 693,132
         C 685,178 720,195 748,224
         C 730,280 690,340 678,410
         C 668,475 668,545 676,612
         C 683,662 692,698 726,715
         L 952,715
         C 972,680 984,624 994,566
         C 1006,522 1062,550 1130,548
         C 1205,546 1262,538 1280,510
         L 1280,0 Z"
    />

    {/* Onda azul no canto inferior esquerdo */}
    <path
      fill="url(#hero-wave)"
      d="M0,646
         C 34,630 88,622 140,640
         C 196,659 246,674 296,666
         C 338,660 364,682 394,715
         L 0,715 Z"
    />

    {/* Brilhos (traços) azul-claros */}
    <path
      d="M714,490 C 703,528 712,574 770,608"
      fill="none"
      stroke="#A9C7E0"
      strokeWidth="10"
      strokeLinecap="round"
      opacity="0.6"
    />
    <path
      d="M1262,0 C 1195,78 1140,180 1150,272 C 1158,342 1212,398 1290,448"
      fill="none"
      stroke="#9CBFDD"
      strokeWidth="14"
      strokeLinecap="round"
      opacity="0.5"
    />

    {/* Arcos finos dourados */}
    <g fill="none" stroke="#D9B27A" strokeWidth="1.1" opacity="0.8">
      <path d="M-20,588 C 60,542 150,496 235,501 C 320,506 362,558 462,570 C 600,586 780,588 950,557 C 1090,531 1192,472 1300,424" />
      <path d="M-20,652 C 80,604 200,562 320,585 C 420,604 560,600 720,606 C 850,610 932,588 1032,552 C 1132,520 1212,506 1300,496" />
    </g>

    {/* Ramo botânico */}
    <g>
      <path
        d="M594,33 C 590,56 612,72 606,102 C 600,136 578,154 588,186 C 600,222 624,242 620,282 C 617,322 604,354 587,391"
        fill="none"
        stroke="#EFEDE8"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.82"
      />
      <g fill="#EFEDE8" opacity="0.82">
        <path d="M605,98 Q 634,74 666,84 Q 640,112 605,98 Z" />
        <path d="M592,168 Q 560,141 531,148 Q 553,178 592,168 Z" />
        <path d="M620,246 Q 654,222 686,231 Q 660,262 620,246 Z" />
      </g>
      <circle cx="599" cy="74" r="6" fill="#E8BE8C" />
      <circle cx="621" cy="100" r="4.5" fill="#EFEDE8" opacity="0.9" />
    </g>

    {/* Estrela de quatro pontas */}
    <path
      d="M546,226 Q 551,252 578,258 Q 551,264 546,290 Q 541,264 514,258 Q 541,252 546,226 Z"
      fill="#F1EFEA"
      opacity="0.95"
    />

    {/* Esfera azul */}
    <circle cx="626" cy="499" r="20" fill="url(#hero-sphere)" />
  </svg>
);

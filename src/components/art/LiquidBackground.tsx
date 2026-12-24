export const LiquidBackground = () => (
  <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
    {/* Formas principais baseadas na imagem */}
    <svg className="absolute w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice">
      {/* Curva superior direita */}
      <path 
        fill="#2A4A7F" 
        opacity="0.8"
        d="M1000,0 Q1200,100 1440,50 L1440,400 Q1200,300 1000,500 Z" 
      />
      {/* Curva inferior esquerda */}
      <path 
        fill="#2A4A7F" 
        opacity="0.6"
        d="M0,400 Q200,500 400,800 L0,800 Z" 
      />
      
      {/* Elementos decorativos (Linhas e estrelas) */}
      <circle cx="200" cy="150" r="4" fill="#E8BE8C" opacity="0.4" />
      <circle cx="1200" cy="600" r="6" fill="#E8BE8C" opacity="0.3" />
      
      <path 
        d="M100,100 Q150,150 100,200" 
        stroke="#E8BE8C" 
        strokeWidth="1" 
        fill="none" 
        opacity="0.2"
      />
    </svg>
    
    {/* Gradiente sutil */}
    <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-brand-DEFAULT/20 to-transparent opacity-40"></div>
  </div>
);

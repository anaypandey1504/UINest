interface FloatingElementProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const FloatingElement = ({ 
  children, 
  delay = 0,
  className = "" 
}: FloatingElementProps) => {
  return (
    <div
      className={`absolute animate-float ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
};

export const PaintSplash = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`absolute w-20 h-20 ${className}`}>
      <div className="w-full h-full bg-creative-gradient rounded-full opacity-30 blur-sm animate-creative-pulse" />
    </div>
  );
};

export const BrushStroke = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`absolute ${className}`}>
      <svg
        width="100"
        height="20"
        viewBox="0 0 100 20"
        className="animate-brush-stroke"
      >
        <path
          d="M10,10 Q30,5 50,15 T90,10"
          stroke="url(#brush-gradient)"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          className="animate-brush-stroke"
        />
        <defs>
          <linearGradient id="brush-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(280 90% 65%)" />
            <stop offset="50%" stopColor="hsl(195 95% 68%)" />
            <stop offset="100%" stopColor="hsl(45 95% 68%)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export const DesignToolIcon = ({ 
  icon: Icon, 
  className = "",
  delay = 0 
}: { 
  icon: any;
  className?: string;
  delay?: number;
}) => {
  return (
    <div 
      className={`w-12 h-12 bg-card-gradient rounded-xl shadow-brush flex items-center justify-center animate-float hover:animate-wobble cursor-pointer transition-all duration-300 hover:scale-110 ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <Icon className="w-6 h-6 text-primary" />
    </div>
  );
};
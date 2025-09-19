interface AvatarStackProps {
  count: number;
  maxVisible?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function AvatarStack({ 
  count, 
  maxVisible = 4, 
  size = 'md',
  className = '' 
}: AvatarStackProps) {
  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base'
  };

  const avatars = Array.from({ length: Math.min(count, maxVisible) }, (_, i) => (
    <div
      key={i}
      className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white font-medium border-2 border-white shadow-sm`}
      style={{ marginLeft: i > 0 ? '-8px' : '0', zIndex: maxVisible - i }}
    >
      {String.fromCharCode(65 + i)}
    </div>
  ));

  const remaining = count - maxVisible;

  return (
    <div className={`flex items-center ${className}`}>
      {avatars}
      {remaining > 0 && (
        <div
          className={`${sizeClasses[size]} rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium border-2 border-white shadow-sm`}
          style={{ marginLeft: '-8px', zIndex: 0 }}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}

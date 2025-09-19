interface FrameContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function FrameContainer({ children, className = '' }: FrameContainerProps) {
  return (
    <div className={`w-full max-w-md mx-auto bg-surface min-h-screen ${className}`}>
      <div className="px-4 py-6">
        {children}
      </div>
    </div>
  );
}

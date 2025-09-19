import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { FrameContainer } from '@/components/ui/FrameContainer';

export default function Loading() {
  return (
    <FrameContainer>
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner />
      </div>
    </FrameContainer>
  );
}

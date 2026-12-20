import { useEffect, useState } from 'react';

export function useFirstInteraction(): boolean {
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const handleInteraction = () => setHasInteracted(true);

    const options: AddEventListenerOptions = { once: true, passive: true };
    window.addEventListener('scroll', handleInteraction, options);
    window.addEventListener('pointermove', handleInteraction, options);
    window.addEventListener('touchstart', handleInteraction, options);

    return () => {
      window.removeEventListener('scroll', handleInteraction);
      window.removeEventListener('pointermove', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };
  }, []);

  return hasInteracted;
}

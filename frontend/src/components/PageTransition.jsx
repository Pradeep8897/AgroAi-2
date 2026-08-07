import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

function PageTransition({ children }) {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState('fade-in');

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      setTransitionStage('fade-out');
      const timeout = window.setTimeout(() => {
        setDisplayLocation(location);
        setTransitionStage('fade-in');
      }, 220);

      return () => window.clearTimeout(timeout);
    }

    return undefined;
  }, [location, displayLocation]);

  return (
    <div
      className={`transition-all duration-300 ease-out ${
        transitionStage === 'fade-in'
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-4'
      }`}
    >
      {children(displayLocation)}
    </div>
  );
}

export default PageTransition;

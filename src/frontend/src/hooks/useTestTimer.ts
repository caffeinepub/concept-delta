import { useState, useEffect, useCallback } from 'react';

export default function useTestTimer(
  section1Duration: number,
  section2Duration: number | null,
  onTimeUp: () => void
) {
  const [currentSection, setCurrentSection] = useState(1);
  const [remainingTime, setRemainingTime] = useState(section1Duration * 60);
  const [totalElapsedTime, setTotalElapsedTime] = useState(0);
  const [isTimeUp, setIsTimeUp] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          if (currentSection === 1 && section2Duration) {
            setCurrentSection(2);
            return section2Duration * 60;
          } else {
            setIsTimeUp(true);
            clearInterval(interval);
            return 0;
          }
        }
        return prev - 1;
      });
      setTotalElapsedTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [currentSection, section2Duration]);

  useEffect(() => {
    if (isTimeUp) {
      onTimeUp();
    }
  }, [isTimeUp, onTimeUp]);

  return {
    currentSection,
    remainingTime,
    totalElapsedTime,
    isTimeUp
  };
}

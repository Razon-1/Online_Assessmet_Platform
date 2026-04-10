import { useEffect } from 'react';
import { useAppDispatch } from './useRedux';
import { incrementTabSwitch } from '../store/candidateExamSlice';

export const useBehavioralTracking = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        dispatch(incrementTabSwitch());
      }
    };

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        dispatch(incrementTabSwitch());
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [dispatch]);
};

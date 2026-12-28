import { useCallback, useEffect, useState } from 'react';
import { reviewApi } from '../api/reviewApi';

export function useReviewSession() {
  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const loadQueue = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await reviewApi.getDue();
      setQueue(res.data || []);
      setIndex(0);
      setIsFlipped(false);
      setShowHint(false);
    } catch (err) {
      setError(err.message || 'Gagal memuat antrean review');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQueue();
  }, [loadQueue]);

  const currentCard = queue[index] || null;
  const total = queue.length;

  const rateCard = async (rating) => {
    if (!currentCard || submitting) return null;
    setSubmitting(true);
    try {
      const res = await reviewApi.submit(currentCard.id, rating);
      setIsFlipped(false);
      setShowHint(false);
      setIndex((prev) => prev + 1);
      return res.data;
    } finally {
      setSubmitting(false);
    }
  };

  return {
    currentCard,
    index,
    total,
    isCompleted: !loading && index >= total,
    isFlipped,
    setIsFlipped,
    showHint,
    setShowHint,
    loading,
    submitting,
    error,
    rateCard,
    reload: loadQueue,
  };
}

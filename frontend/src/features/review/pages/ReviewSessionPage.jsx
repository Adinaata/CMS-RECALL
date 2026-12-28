import { Link } from 'react-router-dom';
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut';
import { useReviewSession } from '../hooks/useReviewSession';
import { FlashcardStage } from '../components/FlashcardStage';
import { RatingControls } from '../components/RatingControls';
import { BracketTitle } from '@/components/ui/BracketTitle';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

export function ReviewSessionPage() {
  const { showToast } = useToast();
  const {
    currentCard,
    index,
    total,
    isCompleted,
    isFlipped,
    setIsFlipped,
    showHint,
    setShowHint,
    loading,
    submitting,
    error,
    rateCard,
    reload,
  } = useReviewSession();

  const handleRate = async (rating) => {
    try {
      const result = await rateCard(rating);
      if (result) {
        showToast(`Dijadwalkan ulang: ${result.flashcard.intervalDays} hari lagi`);
      }
    } catch (err) {
      showToast(err.message || 'Login diperlukan untuk menyimpan hasil review', 'error');
    }
  };

  useKeyboardShortcut(
    {
      ' ': () => {
        if (currentCard && !isFlipped) setIsFlipped(true);
      },
      Enter: () => {
        if (currentCard && !isFlipped) setIsFlipped(true);
      },
      h: () => {
        if (currentCard) setShowHint((prev) => !prev);
      },
      H: () => {
        if (currentCard) setShowHint((prev) => !prev);
      },
      '1': () => isFlipped && handleRate('again'),
      '2': () => isFlipped && handleRate('hard'),
      '3': () => isFlipped && handleRate('good'),
      '4': () => isFlipped && handleRate('easy'),
    },
    Boolean(currentCard)
  );

  const counterLabel =
    total > 0 ? `${String(Math.min(index + 1, total)).padStart(2, '0')} / ${String(total).padStart(2, '0')}` : '00 / 00';

  return (
    <section style={{ maxWidth: '820px', margin: '0 auto' }}>
      <BracketTitle title="Active Recall" tag="REVIEW" counter={counterLabel} />

      {loading && <p className="page-subtitle">Memuat kartu review...</p>}
      {error && <p className="text-error">{error}</p>}

      {!loading && !error && isCompleted && (
        <EmptyState
          title="Sesi Review Selesai!"
          description="Semua kartu yang jatuh tempo sudah Anda evaluasi. Kembali ke Dashboard atau jelajahi Library Konsep."
          action={
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Link to="/" className="btn btn-accent">
                Kembali ke Dashboard
              </Link>
              <Button variant="secondary" onClick={reload}>
                Muat Ulang Antrean
              </Button>
            </div>
          }
        />
      )}

      {!loading && !error && currentCard && (
        <>
          <FlashcardStage
            card={currentCard}
            isFlipped={isFlipped}
            showHint={showHint}
            onFlip={() => setIsFlipped(true)}
            onToggleHint={() => setShowHint((prev) => !prev)}
          />
          {isFlipped && <RatingControls onRate={handleRate} disabled={submitting} />}
        </>
      )}
    </section>
  );
}

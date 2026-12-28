const VALID_RATINGS = ['again', 'hard', 'good', 'easy'];

/**
 * Pure SM-2 spaced repetition calculation.
 * @param {object} params
 * @param {'again'|'hard'|'good'|'easy'} params.rating
 * @param {number} [params.easeFactor=2.5]
 * @param {number} [params.intervalDays=0]
 * @param {number} [params.repetitions=0]
 * @param {Date} [params.now=new Date()]
 */
export function calculateSm2({
  rating,
  easeFactor = 2.5,
  intervalDays = 0,
  repetitions = 0,
  now = new Date(),
}) {
  if (!VALID_RATINGS.includes(rating)) {
    throw new Error(`Invalid SM-2 rating: ${rating}`);
  }

  let nextEase = Number(easeFactor) || 2.5;
  let nextInterval = Number(intervalDays) || 0;
  let nextReps = Number(repetitions) || 0;

  switch (rating) {
    case 'again':
      nextReps = 0;
      nextInterval = 1;
      nextEase = Math.max(1.3, Number((nextEase - 0.2).toFixed(2)));
      break;

    case 'hard':
      nextInterval = Math.max(1, Math.round((nextInterval || 1) * 1.2));
      nextEase = Math.max(1.3, Number((nextEase - 0.15).toFixed(2)));
      break;

    case 'good':
      if (nextReps === 0) {
        nextInterval = 1;
      } else if (nextReps === 1) {
        nextInterval = 6;
      } else {
        nextInterval = Math.round(nextInterval * nextEase);
      }
      nextReps += 1;
      break;

    case 'easy':
      nextInterval = Math.round(Math.max(4, (nextInterval || 1) * nextEase * 1.3));
      nextReps += 1;
      nextEase = Number((nextEase + 0.15).toFixed(2));
      break;
  }

  const nextReviewAt = new Date(now.getTime() + nextInterval * 24 * 60 * 60 * 1000);

  let masteryLevel = 'learning';
  if (rating === 'again') {
    masteryLevel = 'forgot';
  } else if (rating === 'hard') {
    masteryLevel = 'learning';
  } else if (rating === 'easy' || nextReps >= 3) {
    masteryLevel = 'mastered';
  } else {
    masteryLevel = 'familiar';
  }

  return {
    easeFactor: nextEase,
    intervalDays: nextInterval,
    repetitions: nextReps,
    nextReviewAt,
    masteryLevel,
  };
}

import { dashboardRepository } from './dashboard.repository.js';

function computeStreakDays(logs = [], now = new Date()) {
  if (logs.length === 0) return 0;

  const daySet = new Set(
    logs.map((log) => new Date(log.reviewedAt).toISOString().slice(0, 10))
  );

  const todayKey = now.toISOString().slice(0, 10);
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);

  let cursor = daySet.has(todayKey)
    ? new Date(todayKey)
    : daySet.has(yesterdayKey)
      ? new Date(yesterdayKey)
      : null;

  if (!cursor) return 0;

  let streak = 0;
  while (daySet.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor = new Date(cursor.getTime() - 24 * 60 * 60 * 1000);
  }

  return streak;
}

export const dashboardService = {
  async getSummary() {
    const now = new Date();
    const {
      totalTopics,
      totalConcepts,
      dueCount,
      masteryGroups,
      pinnedConcepts,
      recentLogs,
    } = await dashboardRepository.getSummaryData(now);

    const masteryBreakdown = {
      forgot: 0,
      learning: 0,
      familiar: 0,
      mastered: 0,
    };

    for (const group of masteryGroups) {
      if (Object.hasOwn(masteryBreakdown, group.masteryLevel)) {
        masteryBreakdown[group.masteryLevel] = group._count._all;
      }
    }

    return {
      totalTopics,
      totalConcepts,
      dueCount,
      masteryBreakdown,
      streakDays: computeStreakDays(recentLogs, now),
      pinnedConcepts,
    };
  },
};

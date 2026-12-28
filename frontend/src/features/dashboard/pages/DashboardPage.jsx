import { Link } from 'react-router-dom';
import { useFetch } from '@/hooks/useFetch';
import { dashboardApi } from '../api/dashboardApi';
import { StatCard } from '../components/StatCard';
import { DueQueueCard } from '../components/DueQueueCard';
import { MasteryBreakdown } from '../components/MasteryBreakdown';
import { BracketTitle } from '@/components/ui/BracketTitle';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SplitMetaBadge } from '@/components/ui/SplitMetaBadge';

export function DashboardPage() {
  const { data: summary, loading, error } = useFetch(() => dashboardApi.getSummary());

  return (
    <section>
      <BracketTitle title="Dashboard" tag="TELEMETRY" counter="OVERVIEW" />

      {loading && <p className="page-subtitle">Memuat telemetry...</p>}
      {error && <p className="text-error">{error}</p>}

      {summary && (
        <>
          <DueQueueCard dueCount={summary.dueCount} streakDays={summary.streakDays} />

          <div className="grid-stats">
            <StatCard label="Total Konsep" value={summary.totalConcepts} />
            <StatCard label="Total Topics" value={summary.totalTopics} />
            <StatCard label="Due Today" value={summary.dueCount} />
            <StatCard label="Streak (Hari)" value={summary.streakDays} />
          </div>

          <MasteryBreakdown breakdown={summary.masteryBreakdown} />

          <div>
            <div className="page-header" style={{ marginBottom: '0.75rem' }}>
              <h2 style={{ fontFamily: 'var(--ef-font-display)', fontSize: '1.15rem' }}>
                Konsep Ter-pin (Quick Recall)
              </h2>
              <Link to="/concepts" className="btn btn-secondary btn-sm">
                Lihat Semua Konsep
              </Link>
            </div>

            <div className="grid-concepts">
              {(summary.pinnedConcepts || []).map((concept) => (
                <Card key={concept.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <SplitMetaBadge
                      label="Topic"
                      value={concept.topic?.name || '-'}
                      tone={concept.topic?.colorAccent === '#FFFA00' ? 'accent' : 'default'}
                    />
                    <Badge status={concept.masteryLevel} />
                  </div>
                  <Link
                    to={`/concepts/${concept.slug}`}
                    style={{
                      fontFamily: 'var(--ef-font-display)',
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                    }}
                  >
                    [ {concept.title} ]
                  </Link>
                  <p className="page-subtitle" style={{ fontSize: '0.875rem' }}>
                    {concept.summary}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

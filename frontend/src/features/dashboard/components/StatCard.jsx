import { Card } from '@/components/ui/Card';

export function StatCard({ label, value }) {
  return (
    <Card>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </Card>
  );
}

import { SearchInput } from '@/components/ui/SearchInput';
import { Button } from '@/components/ui/Button';

export function ConceptFilters({
  searchValue,
  onSearchChange,
  topic,
  onTopicChange,
  tag,
  onTagChange,
  mastery,
  onMasteryChange,
  topics = [],
  tags = [],
  onReset,
}) {
  return (
    <div
      className="card"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '0.75rem',
        marginBottom: '1.25rem',
        alignItems: 'end',
      }}
    >
      <div>
        <label className="form-label" htmlFor="concept-search">
          Pencarian
        </label>
        <SearchInput
          id="concept-search"
          value={searchValue}
          onChange={onSearchChange}
          placeholder="Cari useMemo, useEffect..."
        />
      </div>

      <div>
        <label className="form-label" htmlFor="filter-topic">
          Topic
        </label>
        <select
          id="filter-topic"
          className="form-select"
          value={topic}
          onChange={(e) => onTopicChange(e.target.value)}
        >
          <option value="">Semua Topic</option>
          {topics.map((t) => (
            <option key={t.id} value={t.slug}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="form-label" htmlFor="filter-tag">
          Tag
        </label>
        <select
          id="filter-tag"
          className="form-select"
          value={tag}
          onChange={(e) => onTagChange(e.target.value)}
        >
          <option value="">Semua Tag</option>
          {tags.map((tg) => (
            <option key={tg.id} value={tg.slug}>
              #{tg.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="form-label" htmlFor="filter-mastery">
          Mastery
        </label>
        <select
          id="filter-mastery"
          className="form-select"
          value={mastery}
          onChange={(e) => onMasteryChange(e.target.value)}
        >
          <option value="">Semua Level</option>
          <option value="forgot">Forgot</option>
          <option value="learning">Learning</option>
          <option value="familiar">Familiar</option>
          <option value="mastered">Mastered</option>
        </select>
      </div>

      <div>
        <Button variant="secondary" onClick={onReset} style={{ width: '100%' }}>
          Reset Filter
        </Button>
      </div>
    </div>
  );
}

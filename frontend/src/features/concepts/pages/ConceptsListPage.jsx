import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '@/hooks/useFetch';
import { useDebounce } from '@/hooks/useDebounce';
import { useQueryParams } from '@/hooks/useQueryParams';
import { topicsApi } from '@/features/topics/api/topicsApi';
import { conceptsApi } from '../api/conceptsApi';
import { useConcepts } from '../hooks/useConcepts';
import { ConceptFilters } from '../components/ConceptFilters';
import { ConceptCard } from '../components/ConceptCard';
import { BracketTitle } from '@/components/ui/BracketTitle';
import { EmptyState } from '@/components/ui/EmptyState';
import { useToast } from '@/components/ui/Toast';

export function ConceptsListPage() {
  const { getParam, setParams } = useQueryParams();
  const { showToast } = useToast();

  const [searchInput, setSearchInput] = useState(() => getParam('q'));
  const debouncedQ = useDebounce(searchInput, 250);

  const topic = getParam('topic');
  const tag = getParam('tag');
  const mastery = getParam('mastery');

  useEffect(() => {
    setParams({ q: debouncedQ });
  }, [debouncedQ, setParams]);

  const { data: topics } = useFetch(() => topicsApi.list());
  const { data: tags } = useFetch(() => conceptsApi.listTags());

  const { concepts, loading, error, refetch } = useConcepts({
    q: debouncedQ,
    topic,
    tag,
    mastery,
  });

  const handleTogglePin = async (concept) => {
    try {
      await conceptsApi.update(concept.id, { isPinned: !concept.isPinned });
      showToast(concept.isPinned ? 'Unpinned dari Dashboard' : 'Pinned ke Dashboard');
      await refetch();
    } catch (err) {
      showToast(err.message || 'Login diperlukan untuk mengubah pin', 'error');
    }
  };

  return (
    <section>
      <div className="page-header">
        <BracketTitle title="Concept Library" tag="ARCHIVE" counter={`${concepts.length} ITEMS`} />
        <Link to="/concepts/new" className="btn btn-accent">
          + Tambah Konsep
        </Link>
      </div>

      <ConceptFilters
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        topic={topic}
        onTopicChange={(val) => setParams({ topic: val })}
        tag={tag}
        onTagChange={(val) => setParams({ tag: val })}
        mastery={mastery}
        onMasteryChange={(val) => setParams({ mastery: val })}
        topics={topics || []}
        tags={tags || []}
        onReset={() => {
          setSearchInput('');
          setParams({ q: '', topic: '', tag: '', mastery: '' });
        }}
      />

      {loading && <p className="page-subtitle">Memuat konsep...</p>}
      {error && <p className="text-error">{error}</p>}

      {!loading && !error && concepts.length === 0 && (
        <EmptyState
          title="Konsep tidak ditemukan"
          description="Coba ubah kata kunci pencarian atau reset filter untuk melihat semua catatan."
          action={
            <Link to="/concepts/new" className="btn btn-accent">
              + Buat Konsep Baru
            </Link>
          }
        />
      )}

      {!loading && !error && concepts.length > 0 && (
        <div className="grid-concepts">
          {concepts.map((concept) => (
            <ConceptCard key={concept.id} concept={concept} onTogglePin={handleTogglePin} />
          ))}
        </div>
      )}
    </section>
  );
}

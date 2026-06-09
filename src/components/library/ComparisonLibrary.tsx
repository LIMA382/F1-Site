import { ChevronRight } from 'lucide-react';
import type { ComparisonEntry } from '../../data/comparisonRegistry';

export type ComparisonLibraryProps = {
  entries: ComparisonEntry[];
  activeId: string;
  onSelect: (id: string) => void;
};

function formatSession(entry: ComparisonEntry) {
  const { context } = entry.comparison;
  return `${context.event} ${context.season} · ${context.session} · ${context.segment}`;
}

export function ComparisonLibrary({ entries, activeId, onSelect }: ComparisonLibraryProps) {
  return (
    <section className="library-panel glass-panel" aria-label="Race library">
      <div className="library-header">
        <div>
          <p className="eyebrow">Race library</p>
          <h2>Choose an analysis</h2>
        </div>
        <span>{entries.length} comparisons</span>
      </div>

      <div className="library-list">
        {entries.map((entry) => {
          const { comparison } = entry;
          const isActive = entry.id === activeId;
          return (
            <button
              className={`library-card ${isActive ? 'active' : ''}`}
              key={entry.id}
              onClick={() => onSelect(entry.id)}
              type="button"
            >
              <div className="library-card-main">
                <div className="library-vs">
                  <span style={{ color: comparison.driverA.color }}>{comparison.driverA.code}</span>
                  <em>vs</em>
                  <span style={{ color: comparison.driverB.color }}>{comparison.driverB.code}</span>
                </div>
                <p>{formatSession(entry)}</p>
              </div>
              <div className="library-card-side">
                <span className={`status-pill ${entry.status.toLowerCase()}`}>{entry.status}</span>
                <ChevronRight size={17} />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

import { useMemo, useState } from 'react';
import { TopNav } from '../components/layout/TopNav';
import { GapExplanation } from '../components/analysis/GapExplanation';
import { HeroComparison } from '../components/analysis/HeroComparison';
import { MetricsStrip } from '../components/analysis/MetricsStrip';
import { TelemetryPanel } from '../components/analysis/TelemetryPanel';
import { TrackAdvantageMap } from '../components/analysis/TrackAdvantageMap';
import { ComparisonLibrary } from '../components/library/ComparisonLibrary';
import { comparisonLibrary } from '../data/comparisonRegistry';

export function RaceScopeApp() {
  const [activeComparisonId, setActiveComparisonId] = useState(comparisonLibrary[0].id);

  const activeComparison = useMemo(() => {
    return comparisonLibrary.find((entry) => entry.id === activeComparisonId)?.comparison ?? comparisonLibrary[0].comparison;
  }, [activeComparisonId]);

  return (
    <div className="app-shell">
      <TopNav comparison={activeComparison} />
      <main className="analysis-page">
        <ComparisonLibrary entries={comparisonLibrary} activeId={activeComparisonId} onSelect={setActiveComparisonId} />
        <HeroComparison comparison={activeComparison} />
        <div className="primary-grid">
          <TrackAdvantageMap comparison={activeComparison} />
          <aside className="right-rail">
            <MetricsStrip comparison={activeComparison} />
            <GapExplanation comparison={activeComparison} />
          </aside>
        </div>
        <TelemetryPanel comparison={activeComparison} />
      </main>
    </div>
  );
}

import { Settings, Share2 } from 'lucide-react';
import type { RaceComparison } from '../../types/telemetry';

type TopNavProps = {
  comparison: RaceComparison;
};

export function TopNav({ comparison }: TopNavProps) {
  const { context, driverA, driverB } = comparison;

  return (
    <header className="top-nav">
      <div className="brand">RaceScope</div>

      <nav className="crumbs" aria-label="Session context">
        <span>{context.event} {context.season}</span>
        <span>/</span>
        <span>{context.session}</span>
        <span>/</span>
        <strong>{context.segment} Lap Analysis</strong>
      </nav>

      <div className="nav-actions">
        <div className="driver-pill" aria-label={`${driverA.code} versus ${driverB.code}`}>
          <span style={{ color: driverA.color }}>{driverA.code}</span>
          <span style={{ color: 'var(--muted)' }}>vs</span>
          <span style={{ color: driverB.color }}>{driverB.code}</span>
        </div>
        <button className="icon-button" aria-label="Share analysis"><Share2 size={17} /></button>
        <button className="icon-button" aria-label="Settings"><Settings size={17} /></button>
      </div>
    </header>
  );
}

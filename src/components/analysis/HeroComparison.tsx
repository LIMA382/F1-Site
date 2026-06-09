import type { RaceComparison } from '../../types/telemetry';

type Props = { comparison: RaceComparison };

export function HeroComparison({ comparison }: Props) {
  const { context, driverA, driverB } = comparison;

  return (
    <section className="hero-comparison">
      <div className="hero-copy">
        <p className="eyebrow">{context.session} · {context.segment} · {context.circuit}</p>
        <h1>
          <span style={{ color: driverA.color }}>{driverA.code}</span>
          <span className="muted-word"> vs </span>
          <span style={{ color: driverB.color }}>{driverB.code}</span>
        </h1>
        <p className="hero-headline">{comparison.headline}</p>
        <p className="hero-summary">{comparison.summary}</p>
      </div>

      <aside className="gap-hero" aria-label="Main comparison result">
        <span className="gap-value">{comparison.gap}</span>
        <span className="gap-label">{comparison.advantageDriver} advantage</span>
        <div className="lap-times">
          <div>
            <span style={{ color: driverB.color }}>{driverB.code}</span>
            <strong>{driverB.lapTime}</strong>
          </div>
          <div>
            <span style={{ color: driverA.color }}>{driverA.code}</span>
            <strong>{driverA.lapTime}</strong>
          </div>
        </div>
      </aside>
    </section>
  );
}

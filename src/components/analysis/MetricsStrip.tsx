import type { RaceComparison } from '../../types/telemetry';

type Props = { comparison: RaceComparison };

export function MetricsStrip({ comparison }: Props) {
  const colorFor = (driver?: string) => {
    if (driver === comparison.driverA.code) return comparison.driverA.color;
    if (driver === comparison.driverB.code) return comparison.driverB.color;
    return 'var(--text)';
  };

  return (
    <section className="metrics-strip" aria-label="Key metrics">
      {comparison.metrics.map((metric) => (
        <article key={metric.id} className="metric-card glass-panel">
          <span>{metric.label}</span>
          <strong style={{ color: colorFor(metric.driver) }}>{metric.value}</strong>
          <p>{metric.detail}</p>
        </article>
      ))}
    </section>
  );
}

import type { RaceComparison } from '../../types/telemetry';

type Props = { comparison: RaceComparison };

export function GapExplanation({ comparison }: Props) {
  const colorFor = (driver: string) =>
    driver === comparison.driverA.code ? comparison.driverA.color : comparison.driverB.color;

  return (
    <section className="gap-explanation glass-panel">
      <div className="section-header compact">
        <div>
          <p className="eyebrow">Explain the gap</p>
          <h2>Three moments decided the lap.</h2>
        </div>
      </div>

      <div className="insight-list">
        {comparison.insights.map((insight) => (
          <article key={insight.id} className="insight-row">
            <div className="insight-marker" style={{ background: colorFor(insight.driver) }} />
            <div>
              <div className="insight-title">
                <span>{insight.location}</span>
                <strong style={{ color: colorFor(insight.driver) }}>{insight.driver} {insight.delta}</strong>
              </div>
              <p>{insight.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import type { AdvantageZone, RaceComparison, TrackPoint } from '../../types/telemetry';

type Props = { comparison: RaceComparison };

type TrackPolyline = {
  id: string;
  points: TrackPoint[];
  advantage: string;
  deltaChange: number;
};

function pointsToSvgPath(points: TrackPoint[]): string {
  if (points.length === 0) return '';
  const [first, ...rest] = points;
  return [`M ${first.x} ${first.y}`, ...rest.map((point) => `L ${point.x} ${point.y}`)].join(' ');
}

function zoneToPolyline(zone: AdvantageZone, points: TrackPoint[], maxDistance: number): TrackPolyline {
  if (points.length <= 2) {
    return { id: zone.id, points, advantage: zone.advantage, deltaChange: zone.deltaChange };
  }

  const startRatio = Math.max(0, Math.min(1, zone.startDistance / maxDistance));
  const endRatio = Math.max(startRatio, Math.min(1, zone.endDistance / maxDistance));
  const startIndex = Math.floor(startRatio * (points.length - 1));
  const endIndex = Math.max(startIndex + 1, Math.ceil(endRatio * (points.length - 1)));

  return {
    id: zone.id,
    points: points.slice(startIndex, Math.min(endIndex + 1, points.length)),
    advantage: zone.advantage,
    deltaChange: zone.deltaChange,
  };
}

export function TrackAdvantageMap({ comparison }: Props) {
  const driverColors = {
    [comparison.driverA.code]: comparison.driverA.color,
    [comparison.driverB.code]: comparison.driverB.color,
    neutral: '#d8d5ce',
  } as Record<string, string>;

  const distances = comparison.track.advantageZones.flatMap((zone) => [zone.startDistance, zone.endDistance]);
  const maxDistance = Math.max(...distances, 1);
  const fullPath = pointsToSvgPath(comparison.track.points);
  const zones = comparison.track.advantageZones.map((zone) => zoneToPolyline(zone, comparison.track.points, maxDistance));

  return (
    <section className="track-story glass-panel">
      <div className="section-header">
        <div>
          <p className="eyebrow">Lap story</p>
          <h2>{comparison.context.circuit}</h2>
        </div>
        <span>{(maxDistance / 1000).toFixed(3)} km</span>
      </div>

      <div className="track-stage">
        <svg viewBox={comparison.track.viewBox} className="track-svg" role="img" aria-label="Track map colored by driver advantage">
          <path d={fullPath} className="track-underlay" />
          {zones.map((zone) => (
            <path
              key={zone.id}
              d={pointsToSvgPath(zone.points)}
              className="track-segment"
              stroke={driverColors[zone.advantage] ?? driverColors.neutral}
              strokeWidth={Math.abs(zone.deltaChange) > 0.08 ? 18 : 15}
            />
          ))}
          {comparison.track.points[0] && comparison.track.points[comparison.track.points.length - 1] && (
            <line
              x1={comparison.track.points[0].x - 5}
              y1={comparison.track.points[0].y - 10}
              x2={comparison.track.points[0].x + 5}
              y2={comparison.track.points[0].y + 10}
              className="finish-line"
            />
          )}
        </svg>
      </div>

      <div className="track-legend">
        <span><i style={{ background: comparison.driverA.color }} /> {comparison.driverA.code} advantage</span>
        <span><i style={{ background: comparison.driverB.color }} /> {comparison.driverB.code} advantage</span>
        <span><i style={{ background: '#d8d5ce' }} /> neutral</span>
      </div>
    </section>
  );
}

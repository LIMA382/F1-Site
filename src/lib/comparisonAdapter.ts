import type { ChartPoint, ComparisonPayload, Metric, RaceComparison } from '../types/telemetry';

function cleanEventName(event: string): string {
  return event.replace(' Grand Prix', ' GP');
}

function createTelemetryRows(payload: ComparisonPayload): ChartPoint[] {
  const { distance, delta, driverA, driverB } = payload.telemetry;
  const maxDistance = Math.max(...distance, 1);

  return distance.map((d, index) => ({
    distance: d,
    label: index === 0 ? 'Start' : index === distance.length - 1 ? 'Finish' : `${Math.round((d / maxDistance) * 100)}%`,
    driverASpeed: driverA.speed[index] ?? 0,
    driverBSpeed: driverB.speed[index] ?? 0,
    driverAThrottle: driverA.throttle[index] ?? 0,
    driverBThrottle: driverB.throttle[index] ?? 0,
    driverABrake: driverA.brake[index] ?? 0,
    driverBBrake: driverB.brake[index] ?? 0,
    driverAGear: driverA.gear[index] ?? 0,
    driverBGear: driverB.gear[index] ?? 0,
    driverADrs: driverA.drs[index] ?? 0,
    driverBDrs: driverB.drs[index] ?? 0,
    delta: delta[index] ?? 0,
  }));
}

function createMetrics(payload: ComparisonPayload): Metric[] {
  const a = payload.driverA.code;
  const b = payload.driverB.code;
  const topA = payload.metrics.topSpeed?.[a];
  const topB = payload.metrics.topSpeed?.[b];
  const minA = payload.metrics.minSpeed?.[a];
  const minB = payload.metrics.minSpeed?.[b];
  const topAdvantage = topA != null && topB != null ? (topB >= topA ? b : a) : payload.result.advantageDriver;
  const minAdvantage = minA != null && minB != null ? (minB >= minA ? b : a) : payload.result.advantageDriver;

  const metrics: Metric[] = [
    {
      id: 'gap',
      label: 'Gap at finish',
      value: payload.result.gapLabel,
      detail: `${payload.result.advantageDriver} advantage`,
      driver: payload.result.advantageDriver,
    },
  ];

  if (topA != null && topB != null) {
    metrics.push({
      id: 'top-speed',
      label: 'Top speed',
      value: `${Math.max(topA, topB).toFixed(0)} km/h`,
      detail: `${topAdvantage} +${Math.abs(topB - topA).toFixed(0)} km/h`,
      driver: topAdvantage,
    });
  }

  if (minA != null && minB != null) {
    metrics.push({
      id: 'min-speed',
      label: 'Minimum speed',
      value: `${Math.max(minA, minB).toFixed(0)} km/h`,
      detail: `${minAdvantage} +${Math.abs(minB - minA).toFixed(0)} km/h`,
      driver: minAdvantage,
    });
  }

  return metrics;
}

function createSummary(payload: ComparisonPayload): string {
  const { driverA, driverB, result } = payload;
  const faster = result.advantageDriver;
  const slower = faster === driverA.code ? driverB.code : driverA.code;
  return `${faster} is faster over the lap, but the delta trace shows where the advantage builds instead of only showing the final time. Use the track map and telemetry strip to see how ${slower} responds section by section.`;
}

export function adaptComparisonPayload(payload: ComparisonPayload): RaceComparison {
  return {
    context: {
      ...payload.context,
      event: cleanEventName(payload.context.event),
    },
    driverA: payload.driverA,
    driverB: payload.driverB,
    headline: payload.result.headline,
    advantageDriver: payload.result.advantageDriver,
    gap: payload.result.gapLabel,
    summary: createSummary(payload),
    track: payload.track,
    telemetry: createTelemetryRows(payload),
    insights: payload.insights,
    metrics: createMetrics(payload),
  };
}

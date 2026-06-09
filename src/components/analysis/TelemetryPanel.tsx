import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { RaceComparison } from '../../types/telemetry';

type Props = { comparison: RaceComparison };
type TelemetryMode = 'speed' | 'inputs' | 'delta';

export function TelemetryPanel({ comparison }: Props) {
  const [mode, setMode] = useState<TelemetryMode>('speed');
  const data = useMemo(() => comparison.telemetry, [comparison.telemetry]);
  const { driverA, driverB } = comparison;

  return (
    <section className="telemetry-panel glass-panel">
      <div className="section-header compact">
        <div>
          <p className="eyebrow">Telemetry</p>
          <h2>{mode === 'speed' ? 'Speed trace' : mode === 'inputs' ? 'Throttle / brake' : 'Cumulative delta'}</h2>
        </div>
        <div className="segmented-control" aria-label="Telemetry mode">
          <button onClick={() => setMode('speed')} className={mode === 'speed' ? 'active' : ''}>Speed</button>
          <button onClick={() => setMode('inputs')} className={mode === 'inputs' ? 'active' : ''}>Throttle / Brake</button>
          <button onClick={() => setMode('delta')} className={mode === 'delta' ? 'active' : ''}>Delta</button>
        </div>
      </div>

      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 12, right: 18, left: -18, bottom: 8 }}>
            <CartesianGrid stroke="rgba(20, 20, 20, 0.06)" vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#99958c', fontSize: 11 }}
              interval="preserveStartEnd"
            />
            <YAxis hide={false} tickLine={false} axisLine={false} tick={{ fill: '#aaa69c', fontSize: 10 }} />
            <Tooltip contentStyle={{ borderRadius: 16, border: '1px solid rgba(20,20,20,.08)', boxShadow: '0 18px 50px rgba(20,20,20,.10)' }} />
            {mode === 'speed' && (
              <>
                <Line type="monotone" dataKey="driverASpeed" name={driverA.code} stroke={driverA.color} strokeWidth={2.2} dot={false} />
                <Line type="monotone" dataKey="driverBSpeed" name={driverB.code} stroke={driverB.color} strokeWidth={2.2} dot={false} />
              </>
            )}
            {mode === 'inputs' && (
              <>
                <Line type="monotone" dataKey="driverAThrottle" name={`${driverA.code} throttle`} stroke={driverA.color} strokeWidth={2.1} dot={false} />
                <Line type="monotone" dataKey="driverBThrottle" name={`${driverB.code} throttle`} stroke={driverB.color} strokeWidth={2.1} dot={false} />
                <Line type="monotone" dataKey="driverABrake" name={`${driverA.code} brake`} stroke={driverA.color} strokeWidth={1.4} strokeDasharray="4 6" dot={false} />
                <Line type="monotone" dataKey="driverBBrake" name={`${driverB.code} brake`} stroke={driverB.color} strokeWidth={1.4} strokeDasharray="4 6" dot={false} />
              </>
            )}
            {mode === 'delta' && (
              <Line type="monotone" dataKey="delta" name={`${driverB.code} - ${driverA.code}`} stroke={comparison.driverB.color} strokeWidth={2.4} dot={false} />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

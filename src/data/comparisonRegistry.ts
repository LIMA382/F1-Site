import britishQ3 from './comparisons/2024-british-q3-ver-nor.json';
import monzaQ3 from './comparisons/2024-monza-q3-lec-sai.json';
import spaRace from './comparisons/2024-spa-race-pia-rus.json';
import { adaptComparisonPayload } from '../lib/comparisonAdapter';
import type { ComparisonPayload, RaceComparison } from '../types/telemetry';

export type ComparisonEntry = {
  id: string;
  label: string;
  status: 'Ready' | 'Prototype';
  comparison: RaceComparison;
};

const payloads: Array<{ id: string; status: ComparisonEntry['status']; payload: ComparisonPayload }> = [
  { id: '2024-british-q3-ver-nor', status: 'Ready', payload: britishQ3 as ComparisonPayload },
  { id: '2024-monza-q3-lec-sai', status: 'Prototype', payload: monzaQ3 as ComparisonPayload },
  { id: '2024-spa-race-pia-rus', status: 'Prototype', payload: spaRace as ComparisonPayload },
];

export const comparisonLibrary: ComparisonEntry[] = payloads.map(({ id, status, payload }) => {
  const comparison = adaptComparisonPayload(payload);
  return {
    id,
    status,
    comparison,
    label: `${comparison.driverA.code} vs ${comparison.driverB.code} · ${comparison.context.circuit}`,
  };
});

export const defaultComparison = comparisonLibrary[0].comparison;

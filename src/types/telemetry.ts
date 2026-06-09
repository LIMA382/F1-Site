export type DriverCode = string;

export type DriverRef = {
  code: DriverCode;
  name: string;
  team: string;
  color: string;
  lapTime: string;
  lapTimeSeconds: number;
  compound?: string;
};

export type SessionContext = {
  season: number;
  event: string;
  country?: string;
  session: string;
  segment: string;
  circuit: string;
};

export type TrackPoint = {
  x: number;
  y: number;
};

export type AdvantageZone = {
  id: string;
  startDistance: number;
  endDistance: number;
  advantage: DriverCode | 'neutral';
  deltaChange: number;
};

export type TelemetrySeries = {
  time: number[];
  speed: number[];
  throttle: number[];
  brake: number[];
  gear: number[];
  drs: number[];
};

export type ComparisonPayload = {
  schemaVersion: 'racescope.comparison.v1';
  context: SessionContext;
  driverA: DriverRef;
  driverB: DriverRef;
  result: {
    gapSeconds: number;
    gapLabel: string;
    advantageDriver: DriverCode;
    headline: string;
  };
  track: {
    viewBox: string;
    points: TrackPoint[];
    advantageZones: AdvantageZone[];
  };
  telemetry: {
    distance: number[];
    delta: number[];
    driverA: TelemetrySeries;
    driverB: TelemetrySeries;
  };
  insights: Insight[];
  metrics: {
    topSpeed?: Record<string, number>;
    minSpeed?: Record<string, number>;
    [key: string]: unknown;
  };
};

export type ChartPoint = {
  distance: number;
  label: string;
  driverASpeed: number;
  driverBSpeed: number;
  driverAThrottle: number;
  driverBThrottle: number;
  driverABrake: number;
  driverBBrake: number;
  driverAGear: number;
  driverBGear: number;
  driverADrs: number;
  driverBDrs: number;
  delta: number;
};

export type Insight = {
  id: string;
  location: string;
  driver: DriverCode;
  delta: string;
  summary: string;
};

export type Metric = {
  id: string;
  label: string;
  value: string;
  detail: string;
  driver?: DriverCode;
};

export type RaceComparison = {
  context: SessionContext;
  driverA: DriverRef;
  driverB: DriverRef;
  headline: string;
  advantageDriver: DriverCode;
  gap: string;
  summary: string;
  track: {
    viewBox: string;
    points: TrackPoint[];
    advantageZones: AdvantageZone[];
  };
  telemetry: ChartPoint[];
  insights: Insight[];
  metrics: Metric[];
};

import { ResponsiveContainer, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useTheme } from '@mui/material/styles';
import { weekly, monthly } from '../../data/learning';

function useAxis() {
  const t = useTheme();
  return {
    axis: { tick: { fill: t.palette.text.secondary, fontSize: 12 }, axisLine: false, tickLine: false },
    tooltip: { contentStyle: { background: t.palette.background.paper, border: `1px solid ${t.palette.divider}`, borderRadius: 12 }, cursor: { fill: 'rgba(139,92,246,.1)' } },
    grid: t.palette.divider,
  };
}

export function WeeklyChart({ height = 230 }) {
  const c = useAxis();
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={weekly} margin={{ left: -20, right: 4, top: 8 }}>
        <defs><linearGradient id="bar" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8B5CF6" /><stop offset="1" stopColor="#2563EB" /></linearGradient></defs>
        <CartesianGrid stroke={c.grid} vertical={false} />
        <XAxis dataKey="day" {...c.axis} /><YAxis {...c.axis} />
        <Tooltip {...c.tooltip} formatter={(v) => [`${v} h`, 'Study time']} />
        <Bar dataKey="hours" fill="url(#bar)" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ProgressChart({ height = 230 }) {
  const c = useAxis();
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={monthly} margin={{ left: -20, right: 8, top: 8 }}>
        <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#EC4899" stopOpacity={0.5} /><stop offset="1" stopColor="#EC4899" stopOpacity={0} /></linearGradient></defs>
        <CartesianGrid stroke={c.grid} vertical={false} />
        <XAxis dataKey="month" {...c.axis} /><YAxis {...c.axis} unit="%" />
        <Tooltip {...c.tooltip} formatter={(v) => [`${v}%`, 'Progress']} />
        <Area type="monotone" dataKey="progress" stroke="#EC4899" strokeWidth={3} fill="url(#area)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

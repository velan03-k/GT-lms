import { Box } from '@mui/material';
import { Code2, Coffee, Terminal, PenTool, BarChart3, Cloud, ShieldCheck, Smartphone } from 'lucide-react';
import { categories } from '../../data/courses';

const art = [
  [Code2, '#7C3AED', '#2563EB'], [Coffee, '#EC4899', '#7C3AED'], [Terminal, '#2563EB', '#06B6D4'], [PenTool, '#8B5CF6', '#EC4899'],
  [BarChart3, '#06B6D4', '#6366F1'], [Cloud, '#2563EB', '#8B5CF6'], [ShieldCheck, '#4338CA', '#7C3AED'], [Smartphone, '#DB2777', '#6366F1'],
];

// Vector course artwork: sharp at any size and works offline.
export default function Thumbnail({ course, height = 160, radius = 14 }) {
  const i = categories.indexOf(course.category);
  const [Icon, a, b] = art[i];
  const shift = course.id.length * 13;
  return (
    <Box className="zoom-img" sx={{ height, borderRadius: `${radius}px`, position: 'relative' }}>
      <Box role="img" aria-label={`${course.title} artwork`} sx={{ width: '100%', height: '100%', position: 'relative', background: `linear-gradient(135deg,${a},${b})`, color: '#fff' }}>
        <svg width="100%" height="100%" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
          <circle cx={40 + shift % 60} cy="30" r="70" fill="#fff" opacity=".12" />
          <circle cx="290" cy={150 - shift % 40} r="90" fill="#fff" opacity=".1" />
          <path d={`M0 140 Q80 ${90 + shift % 50} 160 135 T320 110 V180 H0Z`} fill="#fff" opacity=".12" />
          <rect x="30" y="52" width="130" height="86" rx="12" fill="#fff" opacity=".16" />
          {[0, 1, 2, 3].map((n) => <rect key={n} x="44" y={68 + n * 16} width={90 - ((n * 23 + shift) % 45)} height="6" rx="3" fill="#fff" opacity=".7" />)}
        </svg>
        <Box sx={{ position: 'absolute', right: '12%', top: '50%', transform: 'translateY(-50%)', width: 72, height: 72, borderRadius: '22px', bgcolor: 'rgba(255,255,255,.22)', border: '1px solid rgba(255,255,255,.45)', display: 'grid', placeItems: 'center' }}>
          <Icon size={38} />
        </Box>
      </Box>
    </Box>
  );
}

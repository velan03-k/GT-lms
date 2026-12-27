import { useState } from 'react';
import { Button, Chip, InputAdornment, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { Search } from 'lucide-react';
import { EmptyState, PageHeader, SkeletonGrid, useFakeLoading } from '../../components/common/ui';
import { StaggerGrid } from '../../components/animations/Motion';
import CourseCard from '../../components/courses/CourseCard';
import { categories, courses, instructors } from '../../data/courses';

const sorters = {
  popular: (a, b) => b.students - a.students,
  rating: (a, b) => b.rating - a.rating,
  short: (a, b) => a.hours - b.hours,
  price: (a, b) => a.price - b.price,
};
const initial = { query: '', category: 'All', level: 'All', price: 'All', rating: 0, sort: 'popular' };

export default function Explore() {
  const loading = useFakeLoading();
  const [f, setF] = useState(initial);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const q = f.query.trim().toLowerCase();
  const shown = courses
    .filter((c) => (f.category === 'All' || c.category === f.category) && (f.level === 'All' || c.level === f.level))
    .filter((c) => f.price === 'All' || (f.price === 'Free') === !c.price)
    .filter((c) => c.rating >= f.rating)
    .filter((c) => `${c.title} ${instructors[c.instructor].name} ${c.skills.join(' ')}`.toLowerCase().includes(q))
    .sort(sorters[f.sort]);

  const select = (key, label, options) => (
    <TextField size="small" select label={label} value={f[key]} onChange={set(key)} sx={{ minWidth: 140 }}>
      {options.map(([v, l]) => <MenuItem key={v} value={v}>{l}</MenuItem>)}
    </TextField>
  );

  return (
    <>
      <PageHeader title="Explore Courses" subtitle="Find your next skill" />
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} sx={{
        mb: 2
      }}>
        <TextField size="small" placeholder="Search by title, skill or instructor" value={f.query} onChange={set('query')} sx={{ flex: 1 }} slotProps={{ htmlInput: { 'aria-label': 'Search courses to explore' }, input: { startAdornment: <InputAdornment position="start"><Search size={16} /></InputAdornment> } }} />
        {select('level', 'Difficulty', ['All', 'Beginner', 'Intermediate', 'Advanced'].map((x) => [x, x]))}
        {select('price', 'Price', ['All', 'Free', 'Paid'].map((x) => [x, x]))}
        {select('rating', 'Rating', [[0, 'Any'], [4.7, '4.7 and up'], [4.8, '4.8 and up']])}
        {select('sort', 'Sort by', [['popular', 'Most popular'], ['rating', 'Top rated'], ['short', 'Shortest'], ['price', 'Lowest price']])}
      </Stack>
      <Stack
        direction="row"
        useFlexGap
        spacing={1}
        sx={{
          flexWrap: "wrap",
          mb: 2
        }}>
        {['All', ...categories].map((c) => <Chip key={c} label={c} onClick={() => setF({ ...f, category: c })} color={f.category === c ? 'primary' : 'default'} variant={f.category === c ? 'filled' : 'outlined'} />)}
      </Stack>
      <Typography
        variant="body2"
        sx={{
          color: "text.secondary",
          mb: 2
        }}>{shown.length} courses</Typography>
      {loading ? <SkeletonGrid /> : shown.length ? (
        <StaggerGrid>{shown.map((c) => <CourseCard key={c.id} course={c} />)}</StaggerGrid>
      ) : (
        <EmptyState title="No matching courses" text="Try removing a filter." action={<Button variant="contained" onClick={() => setF(initial)}>Clear filters</Button>} />
      )}
    </>
  );
}

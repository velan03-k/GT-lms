import { useState } from 'react';
import { Box, Button, Chip, InputAdornment, MenuItem, Stack, Tab, Tabs, TextField, ToggleButton, ToggleButtonGroup } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { LayoutGrid, List, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EmptyState, PageHeader, SkeletonGrid, useFakeLoading } from '../../components/common/ui';
import { StaggerGrid } from '../../components/animations/Motion';
import CourseCard from '../../components/courses/CourseCard';
import { getCourse } from '../../data/courses';

export default function MyCourses() {
  const navigate = useNavigate();
  const { stats } = useApp();
  const loading = useFakeLoading();
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('recent');
  const [view, setView] = useState('grid');

  const all = stats.enrolled.map(getCourse);
  const cats = ['All', ...new Set(all.map((c) => c.category))];
  const shown = all
    .filter((c) => tab === 'all' || (tab === 'done') === (stats.progress(c.id) === 100))
    .filter((c) => category === 'All' || c.category === category)
    .filter((c) => c.title.toLowerCase().includes(query.trim().toLowerCase()));
  if (sort === 'title') shown.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'progress') shown.sort((a, b) => stats.progress(b.id) - stats.progress(a.id));
  if (sort === 'recent') shown.reverse();

  return (
    <>
      <PageHeader title="My Courses" subtitle="Everything you are enrolled in" />
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }} variant="scrollable">
        <Tab value="all" label="All" /><Tab value="progress" label="In Progress" /><Tab value="done" label="Completed" />
      </Tabs>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{
        mb: 2
      }}>
        <TextField size="small" placeholder="Search my courses" value={query} onChange={(e) => setQuery(e.target.value)} sx={{ flex: 1 }} slotProps={{ htmlInput: { 'aria-label': 'Search my courses' }, input: { startAdornment: <InputAdornment position="start"><Search size={16} /></InputAdornment> } }} />
        <TextField size="small" select label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)} sx={{ minWidth: 170 }}>
          <MenuItem value="recent">Recently enrolled</MenuItem><MenuItem value="progress">Progress</MenuItem><MenuItem value="title">Title A to Z</MenuItem>
        </TextField>
        <ToggleButtonGroup size="small" exclusive value={view} onChange={(_, v) => v && setView(v)} aria-label="Layout">
          <ToggleButton value="grid" aria-label="Grid view"><LayoutGrid size={18} /></ToggleButton>
          <ToggleButton value="list" aria-label="List view"><List size={18} /></ToggleButton>
        </ToggleButtonGroup>
      </Stack>
      <Stack
        direction="row"
        useFlexGap
        spacing={1}
        sx={{
          flexWrap: "wrap",
          mb: 3
        }}>
        {cats.map((c) => <Chip key={c} label={c} onClick={() => setCategory(c)} color={category === c ? 'primary' : 'default'} variant={category === c ? 'filled' : 'outlined'} />)}
      </Stack>
      {loading ? <SkeletonGrid /> : !shown.length ? (
        <EmptyState title="No courses here" text="Try a different filter, or find something new." action={<Box><Button variant="contained" onClick={() => navigate('/app/explore')}>Explore courses</Button></Box>} />
      ) : (
        <StaggerGrid sx={view === 'list' ? { gridTemplateColumns: 'minmax(0,1fr)' } : undefined}>
          {shown.map((c) => <CourseCard key={c.id} course={c} variant="progress" list={view === 'list'} />)}
        </StaggerGrid>
      )}
    </>
  );
}

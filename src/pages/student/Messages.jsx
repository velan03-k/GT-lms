import { useEffect, useRef, useState } from 'react';
import { Badge, Box, IconButton, InputAdornment, List, ListItemButton, Stack, TextField, Typography } from '@mui/material';
import { ArrowLeft, Search, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { GlassCard, PageHeader, PersonAvatar } from '../../components/common/ui';
import { instructors } from '../../data/courses';
import { autoReplies } from '../../data/learning';
import { gradients } from '../../theme/theme';

export default function Messages() {
  const { state, update } = useApp();
  const [active, setActive] = useState(null);
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');
  const [typing, setTyping] = useState(null);
  const bottom = useRef(null);
  const thread = state.threads.find((t) => t.id === active);
  const list = state.threads.filter((t) => instructors[t.who].name.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => { bottom.current?.scrollTo({ top: bottom.current.scrollHeight }); }, [thread?.messages.length, typing, active]);

  const patch = (id, fn) => update((s) => ({ threads: s.threads.map((t) => (t.id === id ? fn(t) : t)) }));
  const open = (id) => { setActive(id); patch(id, (t) => ({ ...t, unread: 0 })); };
  const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const send = (e) => {
    e.preventDefault();
    const body = text.trim();
    if (!body) return;
    const id = active;
    const count = thread.messages.filter((m) => m.me).length;
    patch(id, (t) => ({ ...t, messages: [...t.messages, { me: true, text: body, time: now() }] }));
    setText('');
    setTyping(id);
    setTimeout(() => {
      patch(id, (t) => ({ ...t, messages: [...t.messages, { me: false, text: autoReplies[count % autoReplies.length], time: now() }] }));
      setTyping(null);
    }, 1400);
  };

  return (
    <>
      <PageHeader title="Messages" subtitle="Simulated conversations with instructors" />
      <GlassCard sx={{ p: 0, overflow: 'hidden', display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: '300px minmax(0,1fr)' }, height: '65vh', minHeight: 420 }}>
        <Box sx={{ borderRight: 1, borderColor: 'divider', display: { xs: thread ? 'none' : 'block', md: 'block' }, overflowY: 'auto' }}>
          <Box sx={{
            p: 1.5
          }}><TextField size="small" fullWidth placeholder="Search instructors" value={query} onChange={(e) => setQuery(e.target.value)} slotProps={{ input: { startAdornment: <InputAdornment position="start"><Search size={16} /></InputAdornment> } }} /></Box>
          {!list.length && <Typography
            sx={{
              p: 2,
              color: "text.secondary"
            }}>No conversations found.</Typography>}
          <List disablePadding>
            {list.map((t) => (
              <ListItemButton key={t.id} selected={t.id === active} onClick={() => open(t.id)} sx={{ gap: 1.5 }}>
                <PersonAvatar name={instructors[t.who].name} color={instructors[t.who].color} />
                <Box
                  sx={{
                    flex: 1,
                    minWidth: 0
                  }}><Typography variant="subtitle2" noWrap>{instructors[t.who].name}</Typography><Typography
                  variant="caption"
                  noWrap
                  sx={{
                    display: "block",
                    color: "text.secondary"
                  }}>{t.messages.at(-1).text}</Typography></Box>
                <Badge badgeContent={t.unread} color="secondary" sx={{ mr: 1 }} />
              </ListItemButton>
            ))}
          </List>
        </Box>
        <Box sx={{ display: { xs: thread ? 'flex' : 'none', md: 'flex' }, flexDirection: 'column', minHeight: 0 }}>
          {!thread ? <Box
            sx={{
              m: "auto",
              textAlign: "center",
              p: 3
            }}><Typography variant="h6">Select a conversation</Typography><Typography sx={{
            color: "text.secondary"
          }}>Your instructors are listed on the left.</Typography></Box> : (
            <>
              <Stack
                direction="row"
                spacing={1.5}
                sx={{
                  alignItems: "center",
                  p: 1.5,
                  borderBottom: 1,
                  borderColor: "divider"
                }}>
                <IconButton aria-label="Back to conversations" onClick={() => setActive(null)} sx={{ display: { md: 'none' } }}><ArrowLeft size={20} /></IconButton>
                <PersonAvatar name={instructors[thread.who].name} color={instructors[thread.who].color} size={38} />
                <Box><Typography sx={{
                  fontWeight: 700
                }}>{instructors[thread.who].name}</Typography><Typography variant="caption">{instructors[thread.who].title}</Typography></Box>
              </Stack>
              <Stack ref={bottom} spacing={1.2} sx={{ flex: 1, overflowY: 'auto', p: 2 }} aria-live="polite">
                {thread.messages.map((m, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
                    <Box sx={{ px: 2, py: 1, borderRadius: 4, background: m.me ? gradients.primary : 'rgba(139,92,246,.14)', color: m.me ? '#fff' : 'text.primary', overflowWrap: 'anywhere' }}>
                      <Typography variant="body2">{m.text}</Typography><Typography sx={{ fontSize: 10, opacity: 0.75, textAlign: 'right' }}>{m.time}</Typography>
                    </Box>
                  </motion.div>
                ))}
                {typing === active && <Typography variant="caption" sx={{
                  color: "text.secondary"
                }}>{instructors[thread.who].name} is typing…</Typography>}
              </Stack>
              <Box component="form" onSubmit={send} sx={{ p: 1.5, display: 'flex', gap: 1, borderTop: 1, borderColor: 'divider' }}>
                <TextField size="small" fullWidth placeholder="Write a message" value={text} onChange={(e) => setText(e.target.value)} />
                <IconButton type="submit" aria-label="Send message" disabled={!text.trim() || typing === active} sx={{ background: gradients.pink, color: '#fff !important', opacity: text.trim() ? 1 : 0.5 }}><Send size={18} /></IconButton>
              </Box>
            </>
          )}
        </Box>
      </GlassCard>
    </>
  );
}

import { Box, Button, Stack, Typography } from '@mui/material';
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import PublicLayout from '../layouts/PublicLayout';
import StudentLayout from '../layouts/StudentLayout';
import Landing from '../pages/public/Landing';
import RequestDemo from '../pages/public/RequestDemo';
import Login from '../pages/auth/Login';
import Dashboard from '../pages/student/Dashboard';
import MyCourses from '../pages/student/MyCourses';
import Explore from '../pages/student/Explore';
import CourseDetails from '../pages/student/CourseDetails';
import Workspace from '../pages/student/Workspace';
import LearningPaths from '../pages/student/LearningPaths';
import Assignments from '../pages/student/Assignments';
import Assessments from '../pages/student/Assessments';
import Quiz from '../pages/student/Quiz';
import Certificates from '../pages/student/Certificates';
import Achievements from '../pages/student/Achievements';
import Messages from '../pages/student/Messages';
import Profile from '../pages/student/Profile';
import Settings from '../pages/student/Settings';

function Protected({ children }) {
  const { session } = useApp();
  const location = useLocation();
  return session ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}

// Remount when the URL id changes so lesson and quiz state never carries over.
function Keyed({ Page }) {
  const { id } = useParams();
  return <Page key={id} />;
}

function NotFound() {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        minHeight: "80vh",
        display: "grid",
        textAlign: "center",
        p: 3,
        placeItems: 'center'
      }}>
      <Stack spacing={2} sx={{
        alignItems: "center"
      }}>
        <Typography variant="h1" className="gradient-text">404</Typography>
        <Typography>We could not find that page.</Typography>
        <Button variant="contained" onClick={() => navigate('/')}>Back to home</Button>
      </Stack>
    </Box>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/request-demo" element={<RequestDemo />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/app" element={<Protected><StudentLayout /></Protected>}>
        <Route index element={<Dashboard />} />
        <Route path="my-courses" element={<MyCourses />} />
        <Route path="explore" element={<Explore />} />
        <Route path="courses/:id" element={<Keyed Page={CourseDetails} />} />
        <Route path="learn/:id" element={<Keyed Page={Workspace} />} />
        <Route path="paths" element={<LearningPaths />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="assessments" element={<Assessments />} />
        <Route path="assessments/:id" element={<Keyed Page={Quiz} />} />
        <Route path="certificates" element={<Certificates />} />
        <Route path="achievements" element={<Achievements />} />
        <Route path="messages" element={<Messages />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

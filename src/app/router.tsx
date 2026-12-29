import { createBrowserRouter } from 'react-router-dom';
import { HomePage } from '../pages/home-page';
import { ExplorePage } from '../pages/explore-page';
import { IndiaPage } from '../pages/india-page';
import { WorldPage } from '../pages/world-page';
import { RiversPage } from '../pages/rivers-page';
import { MountainsPage } from '../pages/mountains-page';
import { ThreeDPage } from '../pages/threed-page';
import { ThreeDIndiaPage } from '../pages/threed-india-page';
import { StoryPage } from '../pages/story-page';
import { QuizPage } from '../pages/quiz-page';
import { LearnPage } from '../pages/learn-page';
import { ProfilePage } from '../pages/profile-page';
import { SettingsPage } from '../pages/settings-page';

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/explore', element: <ExplorePage /> },
  { path: '/india', element: <IndiaPage /> },
  { path: '/world', element: <WorldPage /> },
  { path: '/rivers', element: <RiversPage /> },
  { path: '/mountains', element: <MountainsPage /> },
  { path: '/3d', element: <ThreeDPage /> },
  { path: '/3d-india', element: <ThreeDIndiaPage /> },
  { path: '/story', element: <StoryPage /> },
  { path: '/quiz', element: <QuizPage /> },
  { path: '/learn', element: <LearnPage /> },
  { path: '/profile', element: <ProfilePage /> },
  { path: '/settings', element: <SettingsPage /> },
]);

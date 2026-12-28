import { createBrowserRouter } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage';
import { ConceptsListPage } from '@/features/concepts/pages/ConceptsListPage';
import { ConceptDetailPage } from '@/features/concepts/pages/ConceptDetailPage';
import { ConceptEditorPage } from '@/features/concepts/pages/ConceptEditorPage';
import { TopicsPage } from '@/features/topics/pages/TopicsPage';
import { ReviewSessionPage } from '@/features/review/pages/ReviewSessionPage';
import { PostsPage } from '@/features/posts/pages/PostsPage';
import { PagesManager } from '@/features/pages/pages/PagesManager';
import { MediaLibraryPage } from '@/features/media/pages/MediaLibraryPage';
import { UsersPage } from '@/features/users/pages/UsersPage';
import { SettingsPage } from '@/features/settings/pages/SettingsPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: <AdminLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'concepts', element: <ConceptsListPage /> },
      { path: 'concepts/new', element: <ConceptEditorPage /> },
      { path: 'concepts/:id/edit', element: <ConceptEditorPage /> },
      { path: 'concepts/:slug', element: <ConceptDetailPage /> },
      { path: 'topics', element: <TopicsPage /> },
      { path: 'review', element: <ReviewSessionPage /> },
      // Legacy scaffold routes kept compatible
      { path: 'posts', element: <PostsPage /> },
      { path: 'pages', element: <PagesManager /> },
      { path: 'media', element: <MediaLibraryPage /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
]);

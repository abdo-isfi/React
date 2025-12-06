import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Layout';
import ProtectedRoute from './routes/ProtectedRoute';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Help from './pages/Help';
import Editor from './pages/Editor';
import NotFound from './pages/NotFound';

// Articles
import Articles from './pages/Articles';
// import ArticlesList from './pages/articles/ArticlesList';
import Article from './pages/Article';
import ArticleComments from './pages/ArticleComments';

// Profile
import ProfileLayout from './pages/ProfileLayout';
import ProfileInfo from './pages/ProfileInfo';
import ProfilePosts from './pages/ProfilePosts';

import ArticlesIndex from './pages/ArticlesIndex';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Home */}
        <Route index element={<Home />} />
        
        {/* Articles with nested routes and layout */}
        <Route path="articles" element={<Articles />}>
          <Route index element={<ArticlesIndex />} />
          <Route path=":id" element={<Article />} />
          <Route path=":id/comments" element={<ArticleComments />} />
        </Route>
        
        {/* Static pages */}
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="help" element={<Help />} />
        
        {/* Protected routes */}
        <Route 
          path="admin" 
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="editor" 
          element={
            <ProtectedRoute requireRole="editor">
              <Editor />
            </ProtectedRoute>
          } 
        />
        
        {/* Profile with nested routes and layout */}
        <Route path="profile" element={<ProfileLayout />}>
          <Route index element={<Navigate to="/profile/info" replace />} />
          <Route path="info" element={<ProfileInfo />} />
          <Route path="posts" element={<ProfilePosts />} />
        </Route>
        
        {/* 404 catch-all */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;

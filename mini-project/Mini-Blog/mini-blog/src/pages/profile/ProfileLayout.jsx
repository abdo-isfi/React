import { Outlet, Link } from 'react-router-dom';

const ProfileLayout = () => {
  return (
    <div>
      <nav style={{ padding: '1rem', background: '#e0e0e0' }}>
        <h2>Profile</h2>
        <Link to="/profile/info" style={{ marginRight: '1rem' }}>Info</Link>
        <Link to="/profile/posts">Posts</Link>
      </nav>
      <div style={{ padding: '1rem' }}>
        <Outlet />
      </div>
    </div>
  );
};

export default ProfileLayout;

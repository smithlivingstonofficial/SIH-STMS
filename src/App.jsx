import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';

const Navigation = () => (
  <nav style={{ padding: '10px 20px', background: '#f0f0f0', borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
    <Link to="/" style={{ marginRight: '20px', textDecoration: 'none', color: '#017BFF', fontWeight: 'bold' }}>
      User Dashboard
    </Link>
    <Link to="/admin" style={{ textDecoration: 'none', color: '#017BFF', fontWeight: 'bold' }}>
      Admin Panel
    </Link>
  </nav>
);

function App() {
  return (
    <div className="App">
      <Navigation />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </div>
  );
}

export default App;
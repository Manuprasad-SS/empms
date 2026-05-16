import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Users, UserPlus, LayoutDashboard } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import EmployeeFormPage from './pages/EmployeeFormPage';

function App() {
  return (
    <Router>
      <div className="app-layout">
        <aside className="sidebar">
          <div className="logo-container">
            <div className="logo-icon">
              <Users size={28} color="white" />
            </div>
            <h2>Nexus EMS</h2>
          </div>
          
          <nav className="nav-menu">
            <Link to="/" className="nav-item">
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </Link>
            <Link to="/add" className="nav-item">
              <UserPlus size={20} />
              <span>Add Employee</span>
            </Link>
          </nav>

          <div className="sidebar-footer">
            <p>Admin Portal</p>
          </div>
        </aside>

        <main className="main-content">
          <header className="topbar">
            <div className="user-profile">
              <img src="https://ui-avatars.com/api/?name=Admin&background=6366f1&color=fff" alt="Admin" />
              <span>System Admin</span>
            </div>
          </header>
          
          <div className="page-container">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/add" element={<EmployeeFormPage />} />
              <Route path="/edit/:id" element={<EmployeeFormPage />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, LayoutGrid, List, Edit2, Trash2, UserPlus, Briefcase, Mail } from 'lucide-react';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'
  
  // Delete state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get('/api/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (employee) => {
    setEmployeeToDelete(employee);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      if (employeeToDelete) {
        await axios.delete(`/api/employees/${employeeToDelete._id}`);
        setEmployees(employees.filter(emp => emp._id !== employeeToDelete._id));
      }
    } catch (error) {
      console.error('Error deleting employee:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setEmployeeToDelete(null);
    }
  };

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(search.toLowerCase()) ||
    emp.empId.toLowerCase().includes(search.toLowerCase()) ||
    emp.department.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="loading">Loading employees...</div>;

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Employees Overview</h1>
          <p className="card-subtitle" style={{marginTop: '0.25rem'}}>Manage your team members and their details</p>
        </div>
        <Link to="/add" className="btn btn-primary">
          <UserPlus size={18} />
          <span>New Employee</span>
        </Link>
      </div>

      <div className="card" style={{ padding: '1.5rem' }}>
        <div className="view-controls" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="search-input">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, ID, or department..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              className={`btn ${viewMode === 'table' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setViewMode('table')}
              style={{ padding: '0.5rem' }}
            >
              <List size={20} />
            </button>
            <button 
              className={`btn ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setViewMode('grid')}
              style={{ padding: '0.5rem' }}
            >
              <LayoutGrid size={20} />
            </button>
          </div>
        </div>

        {filteredEmployees.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            No employees found matching your search.
          </div>
        ) : viewMode === 'table' ? (
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Emp ID</th>
                  <th>Contact</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map(emp => (
                  <tr key={emp._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div className="avatar" style={{ width: 36, height: 36, fontSize: '1rem' }}>
                          {emp.name.charAt(0).toUpperCase()}
                        </div>
                        <span style={{ fontWeight: 500 }}>{emp.name}</span>
                      </div>
                    </td>
                    <td>{emp.empId}</td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{emp.email}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{emp.phone}</span>
                      </div>
                    </td>
                    <td><span className="badge">{emp.department}</span></td>
                    <td>{emp.designation}</td>
                    <td>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                        <Link to={`/edit/${emp._id}`} className="action-icon">
                          <Edit2 size={16} />
                        </Link>
                        <button className="action-icon danger" onClick={() => handleDeleteClick(emp)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid-view">
            {filteredEmployees.map(emp => (
              <div key={emp._id} className="card employee-card">
                <div className="employee-card-header">
                  <div className="avatar">{emp.name.charAt(0).toUpperCase()}</div>
                  <div>
                    <h3 className="card-title">{emp.name}</h3>
                    <span className="card-subtitle">{emp.empId}</span>
                  </div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    <Briefcase size={16} />
                    <span>{emp.designation} • <span className="badge">{emp.department}</span></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    <Mail size={16} />
                    <span>{emp.email}</span>
                  </div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500, marginTop: '0.5rem' }}>
                    Salary: ${emp.salary.toLocaleString()}
                  </div>
                </div>

                <div className="card-actions">
                  <Link to={`/edit/${emp._id}`} className="action-icon">
                    <Edit2 size={18} />
                  </Link>
                  <button className="action-icon danger" onClick={() => handleDeleteClick(emp)}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <DeleteConfirmationModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        employeeName={employeeToDelete?.name}
      />
    </>
  );
}

import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Save } from 'lucide-react';

export default function EmployeeFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    empId: '',
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    salary: '',
    dateOfJoining: ''
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      const fetchEmployee = async () => {
        try {
          const response = await axios.get(`/api/employees/${id}`);
          const emp = response.data;
          // Format date for input type="date"
          const dateObj = new Date(emp.dateOfJoining);
          const formattedDate = dateObj.toISOString().split('T')[0];
          
          setFormData({
            ...emp,
            dateOfJoining: formattedDate
          });
        } catch (error) {
          console.error('Failed to fetch employee details', error);
        }
      };
      fetchEmployee();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for field upon edit
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.empId.trim()) newErrors.empId = 'Employee ID is required';
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    // Email regex simple check
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (!formData.designation.trim()) newErrors.designation = 'Designation is required';
    
    if (!formData.salary) {
      newErrors.salary = 'Salary is required';
    } else if (isNaN(formData.salary) || Number(formData.salary) <= 0) {
      newErrors.salary = 'Salary must be a positive number';
    }

    if (!formData.dateOfJoining) newErrors.dateOfJoining = 'Date of joining is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      if (isEditMode) {
        await axios.put(`/api/employees/${id}`, formData);
      } else {
        await axios.post('/api/employees', formData);
      }
      navigate('/');
    } catch (error) {
      console.error('Submission error:', error);
      if (error.response?.data?.message) {
        alert(error.response.data.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/" className="btn btn-outline" style={{ padding: '0.5rem' }}>
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="page-title">{isEditMode ? 'Edit Employee' : 'New Employee'}</h1>
            <p className="card-subtitle" style={{marginTop: '0.25rem'}}>
              {isEditMode ? 'Update the details for existing employee' : 'Fill out the form below to add a new employee'}
            </p>
          </div>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 800, padding: '2rem' }}>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            
            <div className="form-group">
              <label className="form-label">Employee ID</label>
              <input
                type="text"
                className="form-control"
                name="empId"
                value={formData.empId}
                onChange={handleChange}
                placeholder="e.g. EMP001"
                disabled={isEditMode}
              />
              {errors.empId && <span className="error-text">{errors.empId}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@company.com"
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="text"
                className="form-control"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Department</label>
              <select
                className="form-control"
                name="department"
                value={formData.department}
                onChange={handleChange}
              >
                <option value="">Select Department...</option>
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="Sales">Sales</option>
                <option value="HR">Human Resources</option>
                <option value="Finance">Finance</option>
              </select>
              {errors.department && <span className="error-text">{errors.department}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Designation</label>
              <input
                type="text"
                className="form-control"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                placeholder="e.g. Software Engineer"
              />
              {errors.designation && <span className="error-text">{errors.designation}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Salary ($)</label>
              <input
                type="number"
                className="form-control"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                placeholder="75000"
              />
              {errors.salary && <span className="error-text">{errors.salary}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Date of Joining</label>
              <input
                type="date"
                className="form-control"
                name="dateOfJoining"
                value={formData.dateOfJoining}
                onChange={handleChange}
              />
              {errors.dateOfJoining && <span className="error-text">{errors.dateOfJoining}</span>}
            </div>
            
          </div>

          <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
            <Link to="/" className="btn btn-outline">Cancel</Link>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <Save size={18} />
              <span>{submitting ? 'Saving...' : (isEditMode ? 'Update Employee' : 'Create Employee')}</span>
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

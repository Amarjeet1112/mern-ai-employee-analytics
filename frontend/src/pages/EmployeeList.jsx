import { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { FaSearch, FaPlus, FaTrash, FaRobot } from 'react-icons/fa';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Form state for adding employee
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', department: '', skills: '', performanceScore: '', experience: ''
  });

  const fetchEmployees = async () => {
    try {
      const { data } = await api.get(`/employees?search=${search}`);
      setEmployees(data);
    } catch (error) {
      toast.error('Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [search]);

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()),
        performanceScore: Number(formData.performanceScore),
        experience: Number(formData.experience)
      };
      await api.post('/employees', payload);
      toast.success('Employee added successfully');
      setShowAddForm(false);
      setFormData({ name: '', email: '', department: '', skills: '', performanceScore: '', experience: '' });
      fetchEmployees();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add employee');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await api.delete(`/employees/${id}`);
        toast.success('Employee deleted');
        fetchEmployees();
      } catch (error) {
        toast.error('Failed to delete employee');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-gray-100">Employee Directory</h1>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-primary flex items-center gap-2"
        >
          <FaPlus /> Add Employee
        </button>
      </div>

      {/* Search Bar */}
      <div className="glass-panel p-4 flex items-center gap-3">
        <FaSearch className="text-gray-400" />
        <input 
          type="text" 
          placeholder="Search by name or email..."
          className="bg-transparent border-none text-gray-100 focus:outline-none w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Add Employee Form */}
      {showAddForm && (
        <div className="glass-panel p-6 animate-fade-in">
          <h3 className="text-lg font-semibold text-gray-200 mb-4">New Employee Details</h3>
          <form onSubmit={handleAddEmployee} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Full Name" required className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            <input type="email" placeholder="Email Address" required className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            <input type="text" placeholder="Department" required className="input-field" value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} />
            <input type="text" placeholder="Skills (comma separated)" required className="input-field" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} />
            <input type="number" placeholder="Performance Score (1-100)" min="1" max="100" required className="input-field" value={formData.performanceScore} onChange={e => setFormData({...formData, performanceScore: e.target.value})} />
            <input type="number" placeholder="Experience (Years)" min="0" required className="input-field" value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} />
            <div className="md:col-span-2 flex justify-end gap-3 mt-2">
              <button type="button" onClick={() => setShowAddForm(false)} className="px-4 py-2 text-gray-400 hover:text-gray-200">Cancel</button>
              <button type="submit" className="btn-primary">Save Employee</button>
            </div>
          </form>
        </div>
      )}

      {/* Employees Table */}
      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="text-xs uppercase bg-dark-800 text-gray-300">
              <tr>
                <th className="px-6 py-4 font-semibold">Employee</th>
                <th className="px-6 py-4 font-semibold">Department</th>
                <th className="px-6 py-4 font-semibold">Performance</th>
                <th className="px-6 py-4 font-semibold">Experience</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-700">
              {loading ? (
                <tr><td colSpan="5" className="text-center py-8">Loading...</td></tr>
              ) : employees.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-8">No employees found</td></tr>
              ) : (
                employees.map((emp) => (
                  <tr key={emp._id} className="hover:bg-dark-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-200">{emp.name}</div>
                      <div className="text-xs">{emp.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-dark-700 rounded-full text-xs text-primary-400">
                        {emp.department}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-dark-700 rounded-full h-2 max-w-[100px]">
                          <div className="bg-primary-500 h-2 rounded-full" style={{ width: `${emp.performanceScore}%` }}></div>
                        </div>
                        <span>{emp.performanceScore}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">{emp.experience} Yrs</td>
                    <td className="px-6 py-4 text-right flex justify-end gap-3">
                      <button onClick={() => handleDelete(emp._id)} className="text-red-400 hover:text-red-300 p-2">
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EmployeeList;

import { useState, useMemo, useRef } from 'react';
import { useEmployees } from '../contexts/EmployeeContext';
import Header from '../components/layout/Header';
import StatsCard from '../components/dashboard/StatsCard';
import SearchFilter from '../components/employee/SearchFilter';
import EmployeeTable from '../components/employee/EmployeeTable';
import EmployeeForm from '../components/employee/EmployeeForm';
import DeleteConfirm from '../components/employee/DeleteConfirm';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';

const Dashboard = () => {
  const { employees, loading, stats, addEmployee, updateEmployee, deleteEmployee, toggleStatus } = useEmployees();
  const [filters, setFilters] = useState({ search: '', gender: '', status: '' });
  const [showAddModal, setShowAddModal] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const printRef = useRef();

  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesSearch = emp.fullName.toLowerCase().includes(filters.search.toLowerCase());
      const matchesGender = !filters.gender || emp.gender === filters.gender;
      const matchesStatus = !filters.status || 
        (filters.status === 'active' ? emp.isActive : !emp.isActive);
      return matchesSearch && matchesGender && matchesStatus;
    });
  }, [employees, filters]);

  const handleAddEmployee = (data) => {
    addEmployee(data);
    setShowAddModal(false);
  };

  const handleEditEmployee = (data) => {
    updateEmployee(editEmployee.id, data);
    setEditEmployee(null);
  };

  const handleDeleteConfirm = () => {
    deleteEmployee(deleteTarget.id);
    setDeleteTarget(null);
  };

  const handlePrint = () => {
    const printContent = document.getElementById('print-area');
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>Employee List</title>');
    printWindow.document.write(`
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        th { background-color: #f3f4f6; }
        h1 { color: #1f2937; }
        .status { padding: 4px 8px; border-radius: 4px; font-size: 12px; }
        .active { background: #d1fae5; color: #065f46; }
        .inactive { background: #fee2e2; color: #991b1b; }
        img { width: 40px; height: 40px; border-radius: 50%; }
      </style>
    `);
    printWindow.document.write('</head><body>');
    printWindow.document.write('<h1>Employee List</h1>');
    printWindow.document.write(`<p>Generated on: ${new Date().toLocaleDateString()}</p>`);
    printWindow.document.write('<table>');
    printWindow.document.write(`
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Gender</th>
          <th>DOB</th>
          <th>State</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
    `);
    filteredEmployees.forEach((emp, idx) => {
      printWindow.document.write(`
        <tr>
          <td>${idx + 1}</td>
          <td>${emp.fullName}</td>
          <td>${emp.gender}</td>
          <td>${new Date(emp.dob).toLocaleDateString()}</td>
          <td>${emp.state}</td>
          <td><span class="status ${emp.isActive ? 'active' : 'inactive'}">${emp.isActive ? 'Active' : 'Inactive'}</span></td>
        </tr>
      `);
    });
    printWindow.document.write('</tbody></table>');
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total Employees"
            value={stats.total}
            color="indigo"
            icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
          />
          <StatsCard
            title="Active Employees"
            value={stats.active}
            color="green"
            icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          />
          <StatsCard
            title="Inactive Employees"
            value={stats.inactive}
            color="red"
            icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          />
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Employee List</h2>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handlePrint}>
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print
            </Button>
            <Button onClick={() => setShowAddModal(true)}>
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Employee
            </Button>
          </div>
        </div>

        {/* Search & Filter */}
        <SearchFilter filters={filters} onFilterChange={setFilters} />

        {/* Employee Table */}
        <div id="print-area">
          <EmployeeTable
            employees={filteredEmployees}
            onEdit={setEditEmployee}
            onDelete={setDeleteTarget}
            onToggleStatus={toggleStatus}
          />
        </div>
      </main>

      {/* Add Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Employee">
        <EmployeeForm onSubmit={handleAddEmployee} onCancel={() => setShowAddModal(false)} />
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={!!editEmployee} onClose={() => setEditEmployee(null)} title="Edit Employee">
        <EmployeeForm employee={editEmployee} onSubmit={handleEditEmployee} onCancel={() => setEditEmployee(null)} />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Confirm Delete" size="sm">
        <DeleteConfirm employee={deleteTarget} onConfirm={handleDeleteConfirm} onCancel={() => setDeleteTarget(null)} />
      </Modal>
    </div>
  );
};

export default Dashboard;

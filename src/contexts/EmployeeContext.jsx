import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { mockEmployees } from '../data/mockData';

const EmployeeContext = createContext(null);

export const useEmployees = () => {
  const context = useContext(EmployeeContext);
  if (!context) throw new Error('useEmployees must be used within EmployeeProvider');
  return context;
};

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('employees');
    if (saved) {
      setEmployees(JSON.parse(saved));
    } else {
      setEmployees(mockEmployees);
      localStorage.setItem('employees', JSON.stringify(mockEmployees));
    }
    setLoading(false);
  }, []);

  const saveToStorage = (data) => {
    localStorage.setItem('employees', JSON.stringify(data));
  };

  const addEmployee = (employee) => {
    const newEmployee = { ...employee, id: uuidv4() };
    const updated = [...employees, newEmployee];
    setEmployees(updated);
    saveToStorage(updated);
    return newEmployee;
  };

  const updateEmployee = (id, data) => {
    const updated = employees.map(emp => emp.id === id ? { ...emp, ...data } : emp);
    setEmployees(updated);
    saveToStorage(updated);
  };

  const deleteEmployee = (id) => {
    const updated = employees.filter(emp => emp.id !== id);
    setEmployees(updated);
    saveToStorage(updated);
  };

  const toggleStatus = (id) => {
    const updated = employees.map(emp => 
      emp.id === id ? { ...emp, isActive: !emp.isActive } : emp
    );
    setEmployees(updated);
    saveToStorage(updated);
  };

  const stats = {
    total: employees.length,
    active: employees.filter(e => e.isActive).length,
    inactive: employees.filter(e => !e.isActive).length,
  };

  return (
    <EmployeeContext.Provider value={{ 
      employees, loading, stats, addEmployee, updateEmployee, deleteEmployee, toggleStatus 
    }}>
      {children}
    </EmployeeContext.Provider>
  );
};

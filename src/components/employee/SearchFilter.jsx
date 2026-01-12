import Input from '../ui/Input';
import Select from '../ui/Select';

const SearchFilter = ({ filters, onFilterChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search by name..."
        />
        <Select
          name="gender"
          value={filters.gender}
          onChange={handleChange}
          placeholder="All Genders"
          options={['Male', 'Female', 'Other']}
        />
        <Select
          name="status"
          value={filters.status}
          onChange={handleChange}
          placeholder="All Status"
          options={[
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' }
          ]}
        />
      </div>
    </div>
  );
};

export default SearchFilter;

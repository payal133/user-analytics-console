import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Table from '../components/Table';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import { loadCSV } from '../utils/dataLoader';
import { saveToLocalStorage, getFromLocalStorage } from '../utils/storage';
import { exportToCSV } from '../utils/exportCSV';

const UsersList = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  
  // Load filters from localStorage
  const [searchTerm, setSearchTerm] = useState(() => 
    getFromLocalStorage('filter_users_search', '')
  );
  const [statusFilter, setStatusFilter] = useState(() => 
    getFromLocalStorage('filter_users_status', '')
  );
  const [sortOrder, setSortOrder] = useState(() => 
    getFromLocalStorage('filter_users_sort', 'asc')
  );
  const [loading, setLoading] = useState(true);

  // Save filters to localStorage whenever they change
  useEffect(() => {
    saveToLocalStorage('filter_users_search', searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    saveToLocalStorage('filter_users_status', statusFilter);
  }, [statusFilter]);

  useEffect(() => {
    saveToLocalStorage('filter_users_sort', sortOrder);
  }, [sortOrder]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await loadCSV('/user_data.csv');
      setUsers(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const filteredAndSortedUsers = useMemo(() => {
    let result = [...users];

    // Apply search filter
    if (searchTerm) {
      result = result.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.user_id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter) {
      result = result.filter((user) => user.status === statusFilter);
    }

    // Apply sorting
    result.sort((a, b) => {
      const dateA = new Date(a.join_time);
      const dateB = new Date(b.join_time);
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });

    return result;
  }, [users, searchTerm, statusFilter, sortOrder]);

  const columns = [
    {
      key: 'user_id',
      label: 'User ID',
      render: (value) => (
        <span className="font-semibold text-primary hover:underline">{value}</span>
      ),
    },
    { key: 'name', label: 'Name' },
    { 
      key: 'join_time', 
      label: 'Join Time',
      render: (value) => new Date(value).toLocaleString()
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const colors = {
          New: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
          Returning: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
          Deleted: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
        };
        return (
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[value]}`}>
            {value}
          </span>
        );
      },
    },
    { 
      key: 'last_active_time', 
      label: 'Last Active',
      render: (value) => new Date(value).toLocaleString()
    },
  ];

  const handleRowClick = (user) => {
    navigate(`/user/${user.user_id}`);
  };

  const handleExportCSV = () => {
    const dataToExport = filteredAndSortedUsers.map(user => ({
      'User ID': user.user_id,
      'Name': user.name,
      'Join Time': user.join_time,
      'Status': user.status,
      'Last Active Time': user.last_active_time,
    }));
    exportToCSV(dataToExport, `users_${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('');
    setSortOrder('asc');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl text-gray-600 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
        Users List
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search by Name or User ID"
          />
          
          <FilterBar
            label="Filter by Status"
            options={['New', 'Returning', 'Deleted']}
            value={statusFilter}
            onChange={setStatusFilter}
          />

          <div className="flex flex-col mb-4">
            <label className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Sort by Join Time
            </label>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors duration-300 font-medium"
            >
              {sortOrder === 'asc' ? '📅 Oldest First' : '📅 Newest First'}
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between flex-wrap gap-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing {filteredAndSortedUsers.length} of {users.length} users
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium text-sm"
              title="Clear all filters"
            >
              🔄 Clear Filters
            </button>
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium text-sm flex items-center gap-2"
              title="Export filtered data to CSV"
            >
              📥 Export CSV
            </button>
          </div>
        </div>
      </div>

      <Table columns={columns} data={filteredAndSortedUsers} onRowClick={handleRowClick} />
    </div>
  );
};

export default UsersList;


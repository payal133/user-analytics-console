import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Modal from '../components/Modal';
import SearchBar from '../components/SearchBar';
import { loadCSV, generateUserProfiles } from '../utils/dataLoader';

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [searchId, setSearchId] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const usersData = await loadCSV('/user_data.csv');
      const foundUser = usersData.find((u) => u.user_id === id);
      
      if (foundUser) {
        setUser(foundUser);
        const profiles = generateUserProfiles(usersData);
        const userProfile = profiles.find((p) => p.user_id === id);
        setProfile(userProfile);
      }
      setLoading(false);
    };
    fetchData();
  }, [id]);

  const handleSearch = () => {
    if (searchId.trim()) {
      navigate(`/user/${searchId.trim()}`);
      setSearchId('');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl text-gray-600 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
          <h2 className="text-2xl font-bold text-red-800 dark:text-red-200 mb-4">
            User Not Found
          </h2>
          <p className="text-red-600 dark:text-red-300 mb-4">
            User ID "{id}" does not exist.
          </p>
          <Link
            to="/users"
            className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
          >
            Back to Users List
          </Link>
        </div>
      </div>
    );
  }

  const statusColors = {
    New: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    Returning: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    Deleted: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          to="/users"
          className="inline-flex items-center text-primary hover:text-primary-hover font-medium"
        >
          ← Back to Users List
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
          Search User by ID
        </h2>
        <div className="flex gap-2">
          <SearchBar
            value={searchId}
            onChange={setSearchId}
            placeholder="Enter User ID (e.g., u0001)"
          />
          <button
            onClick={handleSearch}
            className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors font-medium whitespace-nowrap"
          >
            Search
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-primary to-primary-hover px-6 py-4">
          <h1 className="text-3xl font-bold text-white">User Details</h1>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Picture */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <img
                  src={profile?.profile_picture}
                  alt={user.name}
                  className="w-full rounded-xl shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
                  onClick={() => setIsModalOpen(true)}
                />
                <p className="text-center mt-3 text-sm text-gray-500 dark:text-gray-400">
                  Click to enlarge
                </p>
              </div>
            </div>

            {/* User Information */}
            <div className="lg:col-span-2">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      User ID
                    </p>
                    <p className="mt-2 text-lg font-bold text-primary">{user.user_id}</p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Name
                    </p>
                    <p className="mt-2 text-lg font-bold text-gray-900 dark:text-white">
                      {user.name}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Status
                    </p>
                    <p className="mt-2">
                      <span className={`px-4 py-2 rounded-full text-sm font-semibold ${statusColors[user.status]}`}>
                        {user.status}
                      </span>
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Join Time
                    </p>
                    <p className="mt-2 text-lg text-gray-900 dark:text-white">
                      {new Date(user.join_time).toLocaleString()}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Last Active
                    </p>
                    <p className="mt-2 text-lg text-gray-900 dark:text-white">
                      {new Date(user.last_active_time).toLocaleString()}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      App Version
                    </p>
                    <p className="mt-2 text-lg font-bold text-gray-900 dark:text-white">
                      {profile?.app_version}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Device
                    </p>
                    <p className="mt-2 text-lg text-gray-900 dark:text-white">
                      {profile?.device}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Location
                    </p>
                    <p className="mt-2 text-lg text-gray-900 dark:text-white">
                      {profile?.location}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Language
                    </p>
                    <p className="mt-2 text-lg text-gray-900 dark:text-white">
                      {profile?.language}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                  <Link
                    to={`/user/${user.user_id}/sessions`}
                    className="inline-block w-full md:w-auto px-8 py-4 bg-gradient-to-r from-primary to-primary-hover text-white rounded-lg hover:shadow-lg transition-all duration-300 text-center font-semibold text-lg"
                  >
                    View User Sessions →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for enlarged image */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <img
          src={profile?.profile_picture}
          alt={user.name}
          className="w-full rounded-lg"
        />
        <p className="text-center mt-4 text-lg font-semibold text-gray-900 dark:text-white">
          {user.name}
        </p>
      </Modal>
    </div>
  );
};

export default UserDetails;


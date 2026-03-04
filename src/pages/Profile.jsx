import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  FiUser, FiMail, FiPhone, FiMapPin, FiCamera, FiLock,
  FiEye, FiEyeOff, FiSave, FiEdit2, FiLogOut, FiSettings,
  FiBriefcase, FiDollarSign, FiCalendar, FiCheckCircle
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout, updateProfile, changePassword, uploadAvatar, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });
  
  const fileInputRef = useRef(null);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      bio: user?.bio || '',
      location: user?.location || ''
    }
  });

  if (!user) {
    navigate('/login');
    return null;
  }

  // Handle profile update
  const onProfileSubmit = async (data) => {
    const result = await updateProfile(data);
    if (result.success) {
      setProfileMessage({ type: 'success', text: 'Profile updated successfully!' });
      setIsEditing(false);
      setTimeout(() => setProfileMessage({ type: '', text: '' }), 3000);
    }
  };

  // Handle password change
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      return;
    }

    const result = await changePassword(passwordData.currentPassword, passwordData.newPassword);
    if (result.success) {
      setPasswordSuccess('Password changed successfully!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => {
        setShowChangePassword(false);
        setPasswordSuccess('');
      }, 3000);
    } else {
      setPasswordError(result.error);
    }
  };

  // Handle avatar upload
  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setProfileMessage({ type: 'error', text: 'Image must be less than 5MB' });
        return;
      }
      
      const result = await uploadAvatar(file);
      if (result.success) {
        setProfileMessage({ type: 'success', text: 'Profile picture updated!' });
        setTimeout(() => setProfileMessage({ type: '', text: '' }), 3000);
      }
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'investments', label: 'My Investments', icon: FiBriefcase },
    { id: 'settings', label: 'Settings', icon: FiSettings },
  ];

  // Mock investments data
  const investments = [
    { id: 1, name: 'Tech Growth Fund', amount: 5000, date: '2025-01-15', status: 'active', return: '+12%' },
    { id: 2, name: 'Real Estate Income', amount: 10000, date: '2025-02-01', status: 'active', return: '+8%' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto container-padding">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Account</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your profile and investment portfolio
          </p>
        </div>

        {/* Success/Error Messages */}
        <AnimatePresence>
          {profileMessage.text && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mb-6 p-4 rounded-lg flex items-center space-x-2 ${
                profileMessage.type === 'success' 
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              <FiCheckCircle className="w-5 h-5" />
              <span>{profileMessage.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-24">
              {/* Profile Picture */}
              <div className="text-center mb-6">
                <div className="relative inline-block group">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-primary-500"
                  />
                  <button
                    onClick={() => fileInputRef.current.click()}
                    className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center 
                             opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <FiCamera className="w-6 h-6 text-white" />
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleAvatarUpload}
                    accept="image/*"
                    className="hidden"
                  />
                </div>
                <h2 className="text-xl font-bold mt-4">{user.name}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Member since {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </div>

              {/* Navigation Tabs */}
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                        activeTab === tab.id
                          ? 'bg-primary-500 text-white'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Logout Button */}
              <button
                onClick={logout}
                className="w-full flex items-center justify-center space-x-2 mt-6 px-4 py-3 
                         border border-red-500 text-red-500 rounded-lg hover:bg-red-500 
                         hover:text-white transition-all"
              >
                <FiLogOut />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            >
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Profile Information</h2>
                    {!isEditing ? (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="flex items-center space-x-2 px-4 py-2 border border-primary-500 
                                 text-primary-500 rounded-lg hover:bg-primary-500 hover:text-white 
                                 transition-colors"
                      >
                        <FiEdit2 />
                        <span>Edit Profile</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setIsEditing(false);
                          reset();
                        }}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleSubmit(onProfileSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label className="block text-sm font-medium mb-2">Full Name</label>
                        <input
                          {...register('name')}
                          disabled={!isEditing}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 
                                   rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700
                                   disabled:bg-gray-100 dark:disabled:bg-gray-800"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        <input
                          {...register('email')}
                          disabled={!isEditing}
                          type="email"
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 
                                   rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700
                                   disabled:bg-gray-100 dark:disabled:bg-gray-800"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-medium mb-2">Phone</label>
                        <input
                          {...register('phone')}
                          disabled={!isEditing}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 
                                   rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700
                                   disabled:bg-gray-100 dark:disabled:bg-gray-800"
                        />
                      </div>

                      {/* Location */}
                      <div>
                        <label className="block text-sm font-medium mb-2">Location</label>
                        <input
                          {...register('location')}
                          disabled={!isEditing}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 
                                   rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700
                                   disabled:bg-gray-100 dark:disabled:bg-gray-800"
                        />
                      </div>
                    </div>

                    {/* Bio */}
                    <div>
                      <label className="block text-sm font-medium mb-2">Bio</label>
                      <textarea
                        {...register('bio')}
                        disabled={!isEditing}
                        rows="4"
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 
                                 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700
                                 disabled:bg-gray-100 dark:disabled:bg-gray-800 resize-none"
                      />
                    </div>

                    {isEditing && (
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary flex items-center space-x-2"
                      >
                        <FiSave />
                        <span>Save Changes</span>
                      </button>
                    )}
                  </form>

                  {/* Change Password Section */}
                  <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-semibold mb-4">Password & Security</h3>
                    
                    {!showChangePassword ? (
                      <button
                        onClick={() => setShowChangePassword(true)}
                        className="btn-secondary"
                      >
                        Change Password
                      </button>
                    ) : (
                      <form onSubmit={handlePasswordChange} className="max-w-md space-y-4">
                        {passwordError && (
                          <div className="p-3 bg-red-100 text-red-700 rounded-lg">
                            {passwordError}
                          </div>
                        )}
                        {passwordSuccess && (
                          <div className="p-3 bg-green-100 text-green-700 rounded-lg">
                            {passwordSuccess}
                          </div>
                        )}

                        {/* Current Password */}
                        <div>
                          <label className="block text-sm font-medium mb-2">Current Password</label>
                          <div className="relative">
                            <input
                              type={showCurrentPassword ? 'text' : 'password'}
                              value={passwordData.currentPassword}
                              onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                              className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2"
                            >
                              {showCurrentPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                          </div>
                        </div>

                        {/* New Password */}
                        <div>
                          <label className="block text-sm font-medium mb-2">New Password</label>
                          <div className="relative">
                            <input
                              type={showNewPassword ? 'text' : 'password'}
                              value={passwordData.newPassword}
                              onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                              className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPassword(!showNewPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2"
                            >
                              {showNewPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                          </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                          <label className="block text-sm font-medium mb-2">Confirm New Password</label>
                          <div className="relative">
                            <input
                              type={showConfirmPassword ? 'text' : 'password'}
                              value={passwordData.confirmPassword}
                              onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                              className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2"
                            >
                              {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                          </div>
                        </div>

                        <div className="flex space-x-3">
                          <button
                            type="submit"
                            className="btn-primary"
                          >
                            Update Password
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setShowChangePassword(false);
                              setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                              setPasswordError('');
                            }}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              )}

              {/* Investments Tab */}
              {activeTab === 'investments' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">My Investments</h2>
                  
                  {investments.length > 0 ? (
                    <div className="space-y-4">
                      {investments.map((inv) => (
                        <div
                          key={inv.id}
                          className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-semibold text-lg">{inv.name}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                Invested on {new Date(inv.date).toLocaleDateString()}
                              </p>
                            </div>
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                              {inv.status}
                            </span>
                          </div>
                          <div className="flex justify-between items-center mt-3">
                            <div>
                              <span className="text-sm text-gray-600 dark:text-gray-400">Amount:</span>
                              <span className="ml-2 font-bold text-primary-500">
                                ${inv.amount.toLocaleString()}
                              </span>
                            </div>
                            <div>
                              <span className="text-sm text-gray-600 dark:text-gray-400">Return:</span>
                              <span className="ml-2 font-bold text-green-500">
                                {inv.return}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <FiBriefcase className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                      <h3 className="text-xl font-semibold mb-2">No Investments Yet</h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Start your investment journey today
                      </p>
                      <button
                        onClick={() => navigate('/investments')}
                        className="btn-primary"
                      >
                        Browse Investments
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Account Settings</h2>
                  
                  <div className="space-y-6">
                    {/* Notification Settings */}
                    <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
                      <h3 className="text-lg font-semibold mb-4">Notifications</h3>
                      <div className="space-y-3">
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="w-4 h-4 text-primary-500" defaultChecked />
                          <span>Email me about new investment opportunities</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="w-4 h-4 text-primary-500" defaultChecked />
                          <span>Email me when my investments perform</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="w-4 h-4 text-primary-500" />
                          <span>Send me monthly newsletter</span>
                        </label>
                      </div>
                    </div>

                    {/* Privacy Settings */}
                    <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
                      <h3 className="text-lg font-semibold mb-4">Privacy</h3>
                      <div className="space-y-3">
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="w-4 h-4 text-primary-500" defaultChecked />
                          <span>Show my profile to other investors</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="w-4 h-4 text-primary-500" />
                          <span>Make my investment amount public</span>
                        </label>
                      </div>
                    </div>

                    {/* Two-Factor Authentication */}
                    <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
                      <h3 className="text-lg font-semibold mb-4">Security</h3>
                      <button className="btn-secondary">
                        Enable Two-Factor Authentication
                      </button>
                    </div>

                    {/* Delete Account */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4 text-red-500">Danger Zone</h3>
                      <button className="px-4 py-2 border border-red-500 text-red-500 rounded-lg 
                                       hover:bg-red-500 hover:text-white transition-colors">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile
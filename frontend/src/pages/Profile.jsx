import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put('/auth/profile', { name, phone });
      toast.success('Profile updated');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md">
      <h1 className="text-lg font-semibold text-stone-900 mb-5">Profile</h1>

      <div className="card">
        <div className="flex items-center gap-4 mb-6 pb-5 border-b border-stone-100">
          <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center">
            <span className="text-amber-700 text-xl font-bold">{user?.name?.charAt(0)?.toUpperCase()}</span>
          </div>
          <div>
            <p className="font-medium text-stone-800">{user?.name}</p>
            <p className="text-sm text-stone-500">{user?.email}</p>
            <span className="text-xs bg-stone-100 text-stone-600 px-2 py-0.5 rounded capitalize mt-1 inline-block">
              {user?.role?.replace('_', ' ')}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Email</label>
            <input
              type="email"
              value={user?.email || ''}
              className="input-field bg-stone-50 text-stone-400"
              disabled
            />
            <p className="text-xs text-stone-400 mt-1">Email cannot be changed</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input-field"
              placeholder="+91 98765 43210"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary mt-2">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;

import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';

const VendorForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '',
    gstNumber: '', category: 'Other', status: 'pending',
    address: { street: '', city: '', state: '', zipCode: '', country: 'India' }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) fetchVendor();
  }, [id]);

  const fetchVendor = async () => {
    try {
      const { data } = await api.get(`/vendors/${id}`);
      setForm({
        ...data,
        address: {
          street: data.addressStreet || '',
          city: data.addressCity || '',
          state: data.addressState || '',
          zipCode: data.addressZipCode || '',
          country: data.addressCountry || 'India'
        }
      });
    } catch {
      toast.error('Failed to load vendor');
      navigate('/dashboard/vendors');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEdit) {
        await api.put(`/vendors/${id}`, form);
        toast.success('Vendor updated');
      } else {
        await api.post('/vendors', form);
        toast.success('Vendor created');
      }
      navigate('/dashboard/vendors');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save vendor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-dark-800 mb-6">{isEdit ? 'Edit Vendor' : 'Add New Vendor'}</h1>

      <form onSubmit={handleSubmit} className="card space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1.5">Name *</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1.5">Company *</label>
            <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1.5">Email *</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1.5">Phone *</label>
            <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1.5">GST Number</label>
            <input type="text" value={form.gstNumber} onChange={(e) => setForm({ ...form, gstNumber: e.target.value })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1.5">Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
              <option value="IT Services">IT Services</option>
              <option value="Hardware">Hardware</option>
              <option value="Software">Software</option>
              <option value="Office Supplies">Office Supplies</option>
              <option value="Logistics">Logistics</option>
              <option value="Consulting">Consulting</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1.5">Status</label>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="input-field">
              <option value="pending">Pending</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="blacklisted">Blacklisted</option>
            </select>
          </div>
        </div>

        <h3 className="text-sm font-semibold text-dark-700 pt-4 border-t border-dark-100">Address</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-dark-700 mb-1.5">Street</label>
            <input type="text" value={form.address?.street || ''} onChange={(e) => setForm({ ...form, address: { ...form.address, street: e.target.value } })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1.5">City</label>
            <input type="text" value={form.address?.city || ''} onChange={(e) => setForm({ ...form, address: { ...form.address, city: e.target.value } })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1.5">State</label>
            <input type="text" value={form.address?.state || ''} onChange={(e) => setForm({ ...form, address: { ...form.address, state: e.target.value } })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1.5">Zip Code</label>
            <input type="text" value={form.address?.zipCode || ''} onChange={(e) => setForm({ ...form, address: { ...form.address, zipCode: e.target.value } })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1.5">Country</label>
            <input type="text" value={form.address?.country || 'India'} onChange={(e) => setForm({ ...form, address: { ...form.address, country: e.target.value } })} className="input-field" />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Saving...' : isEdit ? 'Update Vendor' : 'Create Vendor'}
          </button>
          <button type="button" onClick={() => navigate('/dashboard/vendors')} className="btn-outline">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default VendorForm;

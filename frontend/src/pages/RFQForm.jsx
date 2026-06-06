import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi2';

const RFQForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: '', description: '', deadline: '', vendors: [], items: [{ name: '', description: '', quantity: 1, unit: 'pcs', estimatedPrice: '' }]
  });
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchVendors();
    if (isEdit) fetchRFQ();
  }, [id]);

  const fetchVendors = async () => {
    try {
      const { data } = await api.get('/vendors', { params: { status: 'active', limit: 100 } });
      setVendors(data.vendors);
    } catch {}
  };

  const fetchRFQ = async () => {
    try {
      const { data } = await api.get(`/rfqs/${id}`);
      setForm({
        ...data,
        deadline: data.deadline ? data.deadline.split('T')[0] : '',
        vendors: data.vendors?.map(v => v.id) || []
      });
    } catch {
      toast.error('Failed to load RFQ');
      navigate('/dashboard/rfqs');
    }
  };

  const addItem = () => {
    setForm({ ...form, items: [...form.items, { name: '', description: '', quantity: 1, unit: 'pcs', estimatedPrice: '' }] });
  };

  const removeItem = (index) => {
    setForm({ ...form, items: form.items.filter((_, i) => i !== index) });
  };

  const updateItem = (index, field, value) => {
    const items = [...form.items];
    // Prevent negative numbers
    if ((field === 'quantity' || field === 'estimatedPrice') && Number(value) < 0) return;
    items[index][field] = value;
    setForm({ ...form, items });
  };

  const handleVendorToggle = (vendorId) => {
    const vendorList = form.vendors.includes(vendorId)
      ? form.vendors.filter(v => v !== vendorId)
      : [...form.vendors, vendorId];
    setForm({ ...form, vendors: vendorList });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.items.some(item => !item.name || item.quantity < 1)) {
      toast.error('Please fill all item names and valid quantities');
      return;
    }
    setLoading(true);
    try {
      if (isEdit) {
        await api.put(`/rfqs/${id}`, form);
        toast.success('RFQ updated');
      } else {
        await api.post('/rfqs', form);
        toast.success('RFQ created');
      }
      navigate('/dashboard/rfqs');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save RFQ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-lg font-semibold text-stone-900 mb-5">{isEdit ? 'Edit RFQ' : 'Create New RFQ'}</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="card space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Title *</label>
            <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" placeholder="e.g. Office laptops procurement" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" rows={2} placeholder="Brief details about this request..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Deadline *</label>
            <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="input-field max-w-xs" required min={new Date().toISOString().split('T')[0]} />
          </div>
        </div>

        {/* Items */}
        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-stone-700">Items / Services</label>
            <button type="button" onClick={addItem} className="text-xs text-amber-600 hover:text-amber-700 flex items-center gap-1 font-medium">
              <HiOutlinePlus className="w-3.5 h-3.5" /> Add item
            </button>
          </div>
          {form.items.map((item, index) => (
            <div key={index} className="flex gap-2 items-end p-3 bg-stone-50 rounded border border-stone-100">
              <div className="flex-1">
                <label className="block text-xs text-stone-500 mb-0.5">Name *</label>
                <input type="text" value={item.name} onChange={(e) => updateItem(index, 'name', e.target.value)} className="input-field text-sm" placeholder="Item name" required />
              </div>
              <div className="w-20">
                <label className="block text-xs text-stone-500 mb-0.5">Qty *</label>
                <input type="number" value={item.quantity} onChange={(e) => updateItem(index, 'quantity', e.target.value)} className="input-field text-sm" min="1" required />
              </div>
              <div className="w-20">
                <label className="block text-xs text-stone-500 mb-0.5">Unit</label>
                <input type="text" value={item.unit} onChange={(e) => updateItem(index, 'unit', e.target.value)} className="input-field text-sm" />
              </div>
              <div className="w-28">
                <label className="block text-xs text-stone-500 mb-0.5">Est. Price</label>
                <input type="number" value={item.estimatedPrice} onChange={(e) => updateItem(index, 'estimatedPrice', e.target.value)} className="input-field text-sm" min="0" placeholder="₹" />
              </div>
              {form.items.length > 1 && (
                <button type="button" onClick={() => removeItem(index)} className="p-1.5 text-stone-400 hover:text-red-500 mb-0.5">
                  <HiOutlineTrash className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Vendor Assignment */}
        <div className="card space-y-3">
          <label className="text-sm font-medium text-stone-700">Assign Vendors</label>
          {vendors.length === 0 ? (
            <p className="text-sm text-stone-400">No active vendors. <Link to="/dashboard/vendors/new" className="text-amber-600">Add one first.</Link></p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-40 overflow-y-auto">
              {vendors.map((vendor) => (
                <label key={vendor.id} className="flex items-center gap-2 py-1.5 px-2 rounded hover:bg-stone-50 cursor-pointer text-sm">
                  <input
                    type="checkbox"
                    checked={form.vendors.includes(vendor.id)}
                    onChange={() => handleVendorToggle(vendor.id)}
                    className="rounded border-stone-300 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="text-stone-700">{vendor.name}</span>
                  <span className="text-stone-400 text-xs">({vendor.company})</span>
                </label>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-2 pt-2">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Saving...' : isEdit ? 'Update RFQ' : 'Create RFQ'}
          </button>
          <button type="button" onClick={() => navigate('/dashboard/rfqs')} className="btn-outline">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default RFQForm;

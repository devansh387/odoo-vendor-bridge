import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { HiOutlineMagnifyingGlass, HiOutlinePlus, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi2';

const Vendors = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  useEffect(() => {
    fetchVendors();
  }, [search, statusFilter, categoryFilter]);

  const fetchVendors = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      if (categoryFilter) params.category = categoryFilter;
      const { data } = await api.get('/vendors', { params });
      setVendors(data.vendors);
    } catch {
      toast.error('Failed to fetch vendors');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this vendor?')) return;
    try {
      await api.delete(`/vendors/${id}`);
      toast.success('Vendor deleted');
      fetchVendors();
    } catch {
      toast.error('Failed to delete vendor');
    }
  };

  const getStatusBadge = (status) => {
    const styles = { active: 'badge-success', inactive: 'badge-neutral', pending: 'badge-warning', blacklisted: 'badge-danger' };
    return <span className={styles[status] || 'badge-neutral'}>{status}</span>;
  };

  return (
    <div className="space-y-5 max-w-6xl">
      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">Manage your vendor directory</p>
        <Link to="/dashboard/vendors/new" className="btn-primary text-sm flex items-center gap-1.5">
          <HiOutlinePlus className="w-3.5 h-3.5" />
          Add Vendor
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="flex-1 min-w-[180px] relative">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="input-field pl-9 text-sm"
          />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field w-auto text-sm">
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="pending">Pending</option>
          <option value="blacklisted">Blacklisted</option>
        </select>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="input-field w-auto text-sm">
          <option value="">All Categories</option>
          <option value="IT Services">IT Services</option>
          <option value="Hardware">Hardware</option>
          <option value="Software">Software</option>
          <option value="Office Supplies">Office Supplies</option>
          <option value="Logistics">Logistics</option>
          <option value="Consulting">Consulting</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        {loading ? (
          <p className="text-center py-10 text-sm text-stone-400">Loading...</p>
        ) : vendors.length === 0 ? (
          <p className="text-center py-10 text-sm text-stone-400">No vendors found. Add your first vendor to get started.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-100 bg-stone-50/70">
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Vendor</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Category</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Contact</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Status</th>
                <th className="text-right px-4 py-2.5 text-xs font-medium text-stone-500 uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((vendor) => (
                <tr key={vendor.id} className="border-b border-stone-50 hover:bg-stone-50/50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-stone-800">{vendor.name}</p>
                    <p className="text-xs text-stone-400">{vendor.company}</p>
                  </td>
                  <td className="px-4 py-3 text-stone-600">{vendor.category}</td>
                  <td className="px-4 py-3">
                    <p className="text-stone-600">{vendor.email}</p>
                    <p className="text-xs text-stone-400">{vendor.phone}</p>
                  </td>
                  <td className="px-4 py-3">{getStatusBadge(vendor.status)}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Link to={`/dashboard/vendors/${vendor.id}/edit`} className="p-1.5 text-stone-400 hover:text-amber-600 rounded">
                        <HiOutlinePencil className="w-4 h-4" />
                      </Link>
                      <button onClick={() => handleDelete(vendor.id)} className="p-1.5 text-stone-400 hover:text-red-500 rounded">
                        <HiOutlineTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Vendors;

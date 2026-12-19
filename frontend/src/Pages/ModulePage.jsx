
import { useEffect, useState } from 'react';
import {
    Plus, Pencil, Trash2, Search, X, RefreshCw,
    FolderKanban, ClipboardList, Users, Package,
    CalendarCheck, ShoppingCart, Wallet,
    ChartNoAxesCombined, Filter, ArrowUpRight
} from 'lucide-react';

import API from '../services/api';

const configs = {
    tasks: {
        title: 'Tasks',
        subtitle: 'Track and manage construction activities',
        endpoint: '/tasks',
        icon: ClipboardList,
        fields: [
            { name: 'title', label: 'Task Title', required: true },
            { name: 'description', label: 'Description', type: 'textarea', required: true },
            { name: 'project', label: 'Project', type: 'project', required: true },
            { name: 'assignedTo', label: 'Assigned User ID (Optional)' },
            { name: 'priority', label: 'Priority', type: 'select', options: ['Low', 'Medium', 'High'] },
            { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'In Progress', 'Completed'] },
            { name: 'dueDate', label: 'Due Date', type: 'date', required: true }
        ],
        columns: ['title', 'project', 'priority', 'status', 'dueDate']
    },
    workers: {
        title: 'Workforce',
        subtitle: 'Manage your construction workforce',
        endpoint: '/workers',
        icon: Users,
        fields: [
            { name: 'name', label: 'Worker Name', required: true },
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'phone', label: 'Phone', required: true },
            { name: 'skills', label: 'Skills (comma separated)' },
            { name: 'dailyWage', label: 'Daily Wage', type: 'number', required: true },
            { name: 'project', label: 'Project', type: 'project', required: true },
            { name: 'availability', label: 'Availability', type: 'select', options: ['Available', 'Busy', 'Unavailable'] }
        ],
        columns: ['name', 'phone', 'dailyWage', 'project', 'availability']
    },
    materials: {
        title: 'Inventory',
        subtitle: 'Monitor construction materials and stock',
        endpoint: '/materials',
        icon: Package,
        fields: [
            { name: 'name', label: 'Material Name', required: true },
            { name: 'category', label: 'Category', type: 'select', options: ['Cement', 'Steel', 'Bricks', 'Sand', 'Electrical', 'Other'] },
            { name: 'quantity', label: 'Quantity', type: 'number', required: true },
            { name: 'unit', label: 'Unit', required: true },
            { name: 'unitPrice', label: 'Unit Price', type: 'number', required: true },
            { name: 'project', label: 'Project', type: 'project', required: true },
            { name: 'supplier', label: 'Supplier' }
        ],
        columns: ['name', 'category', 'quantity', 'unit', 'unitPrice', 'project']
    },
    attendance: {
        title: 'Attendance',
        subtitle: 'Monitor daily workforce attendance',
        endpoint: '/attendance',
        icon: CalendarCheck,
        fields: [
            { name: 'worker', label: 'Worker', type: 'worker', required: true },
            { name: 'project', label: 'Project', type: 'project', required: true },
            { name: 'date', label: 'Date', type: 'date', required: true },
            { name: 'status', label: 'Attendance Status', type: 'select', options: ['Present', 'Absent', 'Half Day'] },
            { name: 'remarks', label: 'Remarks' }
        ],
        columns: ['worker', 'project', 'date', 'status', 'remarks']
    },
    procurement: {
        title: 'Procurement',
        subtitle: 'Manage material purchasing and orders',
        endpoint: '/procurement',
        icon: ShoppingCart,
        fields: [
            { name: 'materialName', label: 'Material Name', required: true },
            { name: 'quantity', label: 'Quantity', type: 'number', required: true },
            { name: 'unit', label: 'Unit', required: true },
            { name: 'estimatedCost', label: 'Estimated Cost', type: 'number', required: true },
            { name: 'supplier', label: 'Supplier', required: true },
            { name: 'project', label: 'Project', type: 'project', required: true },
            { name: 'status', label: 'Status', type: 'select', options: ['Requested', 'Approved', 'Ordered', 'Delivered', 'Rejected'] }
        ],
        columns: ['materialName', 'quantity', 'estimatedCost', 'supplier', 'project', 'status']
    },
    expenses: {
        title: 'Expenses',
        subtitle: 'Track project budgets and expenditures',
        endpoint: '/expenses',
        icon: Wallet,
        fields: [
            { name: 'title', label: 'Expense Title', required: true },
            { name: 'category', label: 'Category', type: 'select', options: ['Material', 'Labour', 'Equipment', 'Transport', 'Other'] },
            { name: 'amount', label: 'Amount (₹)', type: 'number', required: true },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'date', label: 'Date', type: 'date' },
            { name: 'project', label: 'Project', type: 'project', required: true }
        ],
        columns: ['title', 'category', 'amount', 'project', 'date']
    },
    progress: {
        title: 'Site Progress',
        subtitle: 'Monitor construction milestones and progress',
        endpoint: '/progress',
        icon: ChartNoAxesCombined,
        canEdit: false,
        fields: [
            { name: 'project', label: 'Project', type: 'project', required: true },
            { name: 'title', label: 'Update Title', required: true },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'percentage', label: 'Progress (%)', type: 'number', required: true },
            { name: 'milestone', label: 'Milestone' },
            { name: 'updateDate', label: 'Update Date', type: 'date' }
        ],
        columns: ['title', 'project', 'percentage', 'milestone', 'updateDate']
    }
};

const emptyValue = (fields) =>
    Object.fromEntries(fields.map(field => [field.name, '']));

const getId = (value) =>
    typeof value === 'object' && value !== null
        ? value._id || value.id || ''
        : value || '';

const getRecords = (data, key) => {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.[key])) return data[key];
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.records)) return data.records;

    const aliases = {
        tasks: ['task'],
        workers: ['worker'],
        materials: ['material'],
        attendance: ['attendances'],
        procurement: ['procurements'],
        expenses: ['expense'],
        progress: ['updates'],
        project: ['projects']
    };

    for (const alias of aliases[key] || []) {
        if (Array.isArray(data?.[alias])) return data[alias];
    }

    return [];
};

const formatLabel = (key) =>
    key.replace(/([A-Z])/g, ' $1')
        .replace(/^./, char => char.toUpperCase());

const ModulePage = ({ module }) => {
    const config = configs[module];

    const [records, setRecords] = useState([]);
    const [projects, setProjects] = useState([]);
    const [workers, setWorkers] = useState([]);
    const [form, setForm] = useState({});
    const [editingId, setEditingId] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    if (!config) {
        return <div className="p-8">Invalid module</div>;
    }

    const Icon = config.icon;

    const fetchRecords = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await API.get(config.endpoint);
            setRecords(getRecords(response.data, module));
        } catch (err) {
            setError(err.response?.data?.message || `Unable to load ${config.title}`);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecords();

        API.get('/projects')
            .then(res => setProjects(getRecords(res.data, 'project')))
            .catch(() => {});

        if (module === 'attendance') {
            API.get('/workers')
                .then(res => setWorkers(getRecords(res.data, 'workers')))
                .catch(() => {});
        }
    }, [module]);

    const openAdd = () => {
        setEditingId(null);
        setForm(emptyValue(config.fields));
        setShowModal(true);
    };

    const openEdit = (record) => {
        const values = {};

        config.fields.forEach(field => {
            const value = record[field.name];

            if (field.name === 'skills' && Array.isArray(value)) {
                values[field.name] = value.join(', ');
            } else if (field.type === 'date' && value) {
                values[field.name] = new Date(value).toISOString().slice(0, 10);
            } else {
                values[field.name] = getId(value);
            }
        });

        setForm(values);
        setEditingId(record._id);
        setShowModal(true);
    };

    const handleChange = (name, value) => {
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            const payload = { ...form };

            if (!payload.assignedTo) {
                delete payload.assignedTo;
            }

            config.fields.forEach(field => {
                if (field.type === 'number' && payload[field.name] !== '') {
                    payload[field.name] = Number(payload[field.name]);
                }

                if (field.name === 'skills') {
                    payload[field.name] = payload[field.name]
                        ? payload[field.name].split(',').map(s => s.trim()).filter(Boolean)
                        : [];
                }
            });

            if (editingId) {
                await API.put(`${config.endpoint}/${editingId}`, payload);
            } else {
                await API.post(config.endpoint, payload);
            }

            setShowModal(false);
            setForm({});
            setEditingId(null);
            await fetchRecords();
        } catch (err) {
            alert(err.response?.data?.message || 'Unable to save record.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this record?')) return;

        try {
            await API.delete(`${config.endpoint}/${id}`);
            fetchRecords();
        } catch (err) {
            alert(err.response?.data?.message || 'Unable to delete record');
        }
    };

    const displayValue = (record, key) => {
        const value = record[key];

        if (value === null || value === undefined || value === '') return '-';

        if (typeof value === 'object' && !Array.isArray(value)) {
            return value.name || value.title || value.email || value._id || '-';
        }

        if (Array.isArray(value)) return value.join(', ');

        if (key.toLowerCase().includes('date')) {
            return new Date(value).toLocaleDateString('en-IN');
        }

        if (['amount', 'unitPrice', 'estimatedCost', 'dailyWage'].includes(key)) {
            return `₹${Number(value).toLocaleString('en-IN')}`;
        }

        if (key === 'percentage') return `${value}%`;

        return String(value);
    };

    const filteredRecords = records.filter(record =>
        config.columns.some(key =>
            String(displayValue(record, key)).toLowerCase().includes(search.toLowerCase())
        )
    );

    const statusColor = (value) => {
        const status = String(value).toLowerCase();

        if (['completed', 'present', 'approved', 'available', 'delivered'].includes(status)) {
            return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20';
        }

        if (['pending', 'requested', 'planning', 'half day', 'busy'].includes(status)) {
            return 'bg-amber-50 text-amber-700 ring-amber-600/20';
        }

        if (['rejected', 'absent', 'unavailable', 'on hold'].includes(status)) {
            return 'bg-red-50 text-red-700 ring-red-600/20';
        }

        if (['high', 'in progress', 'ongoing', 'ordered'].includes(status)) {
            return 'bg-blue-50 text-blue-700 ring-blue-600/20';
        }

        return 'bg-slate-100 text-slate-600 ring-slate-500/20';
    };

    return (
        <div className="min-h-screen bg-[#f5f7fb] p-4 md:p-7 lg:p-9">

            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-8">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold mb-3">
                        <span>BUILDTRACK</span>
                        <span>/</span>
                        <span className="text-blue-600">{config.title.toUpperCase()}</span>
                    </div>

                    <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
                        {config.title}
                    </h1>

                    <p className="text-slate-500 mt-2 text-sm">
                        {config.subtitle}
                    </p>
                </div>

                <button
                    onClick={openAdd}
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3.5 rounded-xl font-semibold text-sm shadow-lg shadow-blue-600/20 transition"
                >
                    <Plus size={19} />
                    Add {config.title}
                </button>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-slate-500">Total Records</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-2">
                                {records.length}
                            </h3>
                        </div>
                        <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
                            <Icon size={23} />
                        </div>
                    </div>
                    <p className="text-xs text-slate-400 mt-3">All registered {config.title.toLowerCase()}</p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-slate-500">Showing Results</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-2">
                                {filteredRecords.length}
                            </h3>
                        </div>
                        <div className="bg-violet-50 text-violet-600 p-3 rounded-xl">
                            <Filter size={23} />
                        </div>
                    </div>
                    <p className="text-xs text-slate-400 mt-3">Based on current search</p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-slate-500">Projects</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-2">
                                {projects.length}
                            </h3>
                        </div>
                        <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl">
                            <FolderKanban size={23} />
                        </div>
                    </div>
                    <p className="text-xs text-slate-400 mt-3">Available project records</p>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="p-5 md:p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between gap-4">
                    <div>
                        <h2 className="font-bold text-slate-800 text-lg">
                            {config.title} Directory
                        </h2>
                        <p className="text-xs text-slate-400 mt-1">
                            View, search and manage your records
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 sm:w-64 focus-within:border-blue-400">
                            <Search size={17} className="text-slate-400" />
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder={`Search ${config.title}...`}
                                className="bg-transparent outline-none w-full text-sm"
                            />
                        </div>

                        <button
                            onClick={fetchRecords}
                            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium transition"
                        >
                            <RefreshCw size={16} />
                            Refresh
                        </button>
                    </div>
                </div>

                {error && (
                    <div className="m-5 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="p-16 text-center">
                        <RefreshCw className="animate-spin mx-auto text-blue-600 mb-3" size={28} />
                        <p className="text-slate-500 text-sm">Loading {config.title}...</p>
                    </div>
                ) : filteredRecords.length === 0 ? (
                    <div className="p-16 text-center">
                        <div className="bg-slate-100 rounded-2xl p-4 inline-flex mb-4">
                            <Icon size={30} className="text-slate-400" />
                        </div>
                        <h3 className="font-bold text-slate-700">No records found</h3>
                        <p className="text-sm text-slate-400 mt-2">
                            Add your first record or change your search.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider">
                                <tr>
                                    {config.columns.map(key => (
                                        <th key={key} className="px-6 py-4 font-semibold whitespace-nowrap">
                                            {formatLabel(key)}
                                        </th>
                                    ))}
                                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {filteredRecords.map(record => (
                                    <tr key={record._id} className="hover:bg-blue-50/30 transition-colors">
                                        {config.columns.map(key => {
                                            const value = displayValue(record, key);
                                            const isStatus = ['status', 'priority', 'availability'].includes(key);

                                            return (
                                                <td key={key} className="px-6 py-4 whitespace-nowrap text-slate-700">
                                                    {isStatus ? (
                                                        <span className={`inline-flex px-3 py-1.5 rounded-full text-xs font-semibold ring-1 ring-inset ${statusColor(value)}`}>
                                                            {value}
                                                        </span>
                                                    ) : key === 'percentage' ? (
                                                        <div className="flex items-center gap-3 min-w-32">
                                                            <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden">
                                                                <div
                                                                    className="h-full bg-blue-600 rounded-full"
                                                                    style={{ width: `${Math.min(100, Math.max(0, Number(record[key]) || 0))}%` }}
                                                                />
                                                            </div>
                                                            <span className="font-semibold text-slate-700">{value}</span>
                                                        </div>
                                                    ) : (
                                                        <span className="font-medium">{value}</span>
                                                    )}
                                                </td>
                                            );
                                        })}

                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <div className="flex justify-end gap-2">
                                                {config.canEdit !== false && (
                                                    <button
                                                        onClick={() => openEdit(record)}
                                                        title="Edit"
                                                        className="p-2 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 transition"
                                                    >
                                                        <Pencil size={16} />
                                                    </button>
                                                )}

                                                <button
                                                    onClick={() => handleDelete(record._id)}
                                                    title="Delete"
                                                    className="p-2 rounded-lg text-red-500 bg-red-50 hover:bg-red-100 transition"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="border-t border-slate-100 px-6 py-4 flex items-center justify-between text-xs text-slate-400">
                    <span>Showing {filteredRecords.length} of {records.length} records</span>
                    <span className="flex items-center gap-1">
                        BuildTrack <ArrowUpRight size={13} />
                    </span>
                </div>
            </div>

            {/* Add / Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">

                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl">

                        <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-6 border-b border-slate-100">
                            <div>
                                <p className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-1">
                                    BuildTrack Workspace
                                </p>
                                <h2 className="text-xl font-bold text-slate-800">
                                    {editingId ? 'Edit' : 'Create'} {config.title}
                                </h2>
                            </div>

                            <button
                                onClick={() => setShowModal(false)}
                                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500"
                            >
                                <X size={21} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">

                            {config.fields.map(field => (
                                <div
                                    key={field.name}
                                    className={field.type === 'textarea' ? 'sm:col-span-2' : ''}
                                >
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        {field.label}
                                        {field.required && <span className="text-red-500 ml-1">*</span>}
                                    </label>

                                    {field.type === 'select' ? (
                                        <select
                                            required={field.required}
                                            value={form[field.name] || ''}
                                            onChange={e => handleChange(field.name, e.target.value)}
                                            className="w-full border border-slate-200 rounded-xl p-3.5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 bg-white"
                                        >
                                            <option value="">Select {field.label}</option>
                                            {field.options.map(option => (
                                                <option key={option} value={option}>{option}</option>
                                            ))}
                                        </select>
                                    ) : field.type === 'project' || field.type === 'worker' ? (
                                        <select
                                            required={field.required}
                                            value={form[field.name] || ''}
                                            onChange={e => handleChange(field.name, e.target.value)}
                                            className="w-full border border-slate-200 rounded-xl p-3.5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 bg-white"
                                        >
                                            <option value="">Select {field.label}</option>
                                            {(field.type === 'project' ? projects : workers).map(item => (
                                                <option key={item._id} value={item._id}>
                                                    {item.name || item.title}
                                                </option>
                                            ))}
                                        </select>
                                    ) : field.type === 'textarea' ? (
                                        <textarea
                                            required={field.required}
                                            value={form[field.name] || ''}
                                            onChange={e => handleChange(field.name, e.target.value)}
                                            placeholder={`Enter ${field.label.toLowerCase()}`}
                                            className="w-full border border-slate-200 rounded-xl p-3.5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 resize-none"
                                            rows="3"
                                        />
                                    ) : (
                                        <input
                                            type={field.type || 'text'}
                                            required={field.required}
                                            min={field.type === 'number' ? 0 : undefined}
                                            max={field.name === 'percentage' ? 100 : undefined}
                                            value={form[field.name] || ''}
                                            onChange={e => handleChange(field.name, e.target.value)}
                                            placeholder={`Enter ${field.label.toLowerCase()}`}
                                            className="w-full border border-slate-200 rounded-xl p-3.5 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                        />
                                    )}
                                </div>
                            ))}

                            <div className="sm:col-span-2 flex justify-end gap-3 mt-4 pt-5 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-sm"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm shadow-lg shadow-blue-600/20"
                                >
                                    {saving ? 'Saving...' : editingId ? 'Update Record' : 'Create Record'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ModulePage;

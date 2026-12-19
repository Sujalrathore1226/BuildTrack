
import { useEffect, useState } from 'react';
import API from '../services/api';
import {
    Plus, Search, Pencil, Trash2, X,
    FolderKanban, MapPin, CalendarDays,
    IndianRupee, RefreshCw
} from 'lucide-react';

const emptyForm = {
    name: '',
    description: '',
    location: '',
    startDate: '',
    endDate: '',
    budget: '',
    status: 'Planning'
};

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchProjects = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await API.get('/projects');

            const data = response.data;
            setProjects(
                Array.isArray(data)
                    ? data
                    : data.projects || data.data || []
            );
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load projects');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const openCreateModal = () => {
        setEditingId(null);
        setForm(emptyForm);
        setShowModal(true);
    };

    const openEditModal = (project) => {
        setEditingId(project._id);

        setForm({
            name: project.name || '',
            description: project.description || '',
            location: project.location || '',
            startDate: project.startDate
                ? new Date(project.startDate).toISOString().slice(0, 10)
                : '',
            endDate: project.endDate
                ? new Date(project.endDate).toISOString().slice(0, 10)
                : '',
            budget: project.budget ?? '',
            status: project.status || 'Planning'
        });

        setShowModal(true);
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const payload = {
                ...form,
                budget: Number(form.budget)
            };

            if (editingId) {
                await API.put(`/projects/${editingId}`, payload);
            } else {
                await API.post('/projects', payload);
            }

            setShowModal(false);
            setForm(emptyForm);
            setEditingId(null);
            fetchProjects();
        } catch (err) {
            alert(err.response?.data?.message || 'Unable to save project');
        }
    };

    const deleteProject = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this project?'
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/projects/${id}`);
            fetchProjects();
        } catch (err) {
            alert(err.response?.data?.message || 'Unable to delete project');
        }
    };

    const filteredProjects = projects.filter((project) =>
        `${project.name} ${project.location} ${project.status}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const statusStyle = {
        Planning: 'bg-blue-100 text-blue-700',
        Ongoing: 'bg-green-100 text-green-700',
        Completed: 'bg-purple-100 text-purple-700',
        'On Hold': 'bg-orange-100 text-orange-700'
    };

    return (
        <div className="p-8">

            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Projects
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Manage all your construction projects.
                    </p>
                </div>

                <button
                    onClick={openCreateModal}
                    className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
                >
                    <Plus size={19} />
                    Add Project
                </button>
            </div>

            {/* Search and refresh */}
            <div className="bg-white border rounded-xl p-4 mb-6 flex gap-3">
                <div className="flex items-center gap-2 bg-slate-50 border rounded-lg px-3 flex-1">
                    <Search size={19} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full py-2 outline-none bg-transparent"
                    />
                </div>

                <button
                    onClick={fetchProjects}
                    className="p-3 border rounded-lg hover:bg-slate-50"
                    title="Refresh"
                >
                    <RefreshCw size={18} />
                </button>
            </div>

            {/* Error */}
            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-5">
                    {error}
                </div>
            )}

            {/* Projects list */}
            {loading ? (
                <div className="bg-white p-10 text-center rounded-xl border">
                    Loading projects...
                </div>
            ) : filteredProjects.length === 0 ? (
                <div className="bg-white border rounded-xl p-12 text-center">
                    <FolderKanban
                        size={45}
                        className="mx-auto text-slate-300 mb-4"
                    />
                    <h2 className="text-lg font-semibold text-slate-700">
                        No projects found
                    </h2>
                    <p className="text-slate-500 text-sm mt-1">
                        Add your first construction project.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    {filteredProjects.map((project) => (
                        <div
                            key={project._id}
                            className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition"
                        >
                            <div className="flex justify-between gap-3">
                                <div>
                                    <h2 className="text-lg font-bold text-slate-800">
                                        {project.name}
                                    </h2>

                                    <div className="flex items-center gap-1 text-sm text-slate-500 mt-2">
                                        <MapPin size={15} />
                                        {project.location || 'Location not specified'}
                                    </div>
                                </div>

                                <span className={`h-fit px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[project.status] || 'bg-slate-100 text-slate-600'}`}>
                                    {project.status}
                                </span>
                            </div>

                            <p className="text-sm text-slate-500 mt-4 line-clamp-2">
                                {project.description || 'No description available.'}
                            </p>

                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <div>
                                    <p className="text-xs text-slate-400 flex items-center gap-1">
                                        <CalendarDays size={14} /> Start Date
                                    </p>
                                    <p className="text-sm font-semibold mt-1">
                                        {project.startDate
                                            ? new Date(project.startDate).toLocaleDateString('en-IN')
                                            : '—'}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-400 flex items-center gap-1">
                                        <CalendarDays size={14} /> End Date
                                    </p>
                                    <p className="text-sm font-semibold mt-1">
                                        {project.endDate
                                            ? new Date(project.endDate).toLocaleDateString('en-IN')
                                            : '—'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-t mt-5 pt-4">
                                <div>
                                    <p className="text-xs text-slate-400">
                                        Project Budget
                                    </p>
                                    <p className="font-bold text-slate-800 flex items-center mt-1">
                                        <IndianRupee size={16} />
                                        {Number(project.budget || 0).toLocaleString('en-IN')}
                                    </p>
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => openEditModal(project)}
                                        className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"
                                        title="Edit"
                                    >
                                        <Pencil size={17} />
                                    </button>

                                    <button
                                        onClick={() => deleteProject(project._id)}
                                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                                        title="Delete"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Create/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">

                        <div className="flex justify-between items-center p-6 border-b">
                            <h2 className="text-xl font-bold">
                                {editingId ? 'Edit Project' : 'Create Project'}
                            </h2>

                            <button
                                onClick={() => setShowModal(false)}
                                className="p-2 hover:bg-slate-100 rounded-lg"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Project Name *
                                </label>
                                <input
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter project name"
                                    className="w-full border rounded-lg p-3 outline-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    rows="3"
                                    placeholder="Project description"
                                    className="w-full border rounded-lg p-3 outline-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Location
                                </label>
                                <input
                                    name="location"
                                    value={form.location}
                                    onChange={handleChange}
                                    placeholder="Jaipur, Rajasthan"
                                    className="w-full border rounded-lg p-3 outline-blue-500"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Start Date
                                    </label>
                                    <input
                                        type="date"
                                        name="startDate"
                                        value={form.startDate}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        End Date
                                    </label>
                                    <input
                                        type="date"
                                        name="endDate"
                                        value={form.endDate}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Budget (₹)
                                </label>
                                <input
                                    type="number"
                                    name="budget"
                                    value={form.budget}
                                    onChange={handleChange}
                                    min="0"
                                    placeholder="Enter project budget"
                                    className="w-full border rounded-lg p-3"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Project Status
                                </label>
                                <select
                                    name="status"
                                    value={form.status}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg p-3 bg-white"
                                >
                                    <option value="Planning">Planning</option>
                                    <option value="Ongoing">Ongoing</option>
                                    <option value="Completed">Completed</option>
                                    <option value="On Hold">On Hold</option>
                                </select>
                            </div>

                            <div className="flex justify-end gap-3 pt-3">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-5 py-3 border rounded-lg"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    {editingId ? 'Update Project' : 'Create Project'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Projects;


import {
    Bell, Search, UserCircle, ChevronDown, Menu
} from 'lucide-react';

import { useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    const pageNames = {
        '/': 'Dashboard',
        '/projects': 'Projects',
        '/tasks': 'Tasks',
        '/workers': 'Workforce',
        '/materials': 'Inventory',
        '/attendance': 'Attendance',
        '/procurement': 'Procurement',
        '/expenses': 'Expenses',
        '/progress': 'Site Progress'
    };

    let user = {};

    try {
        user = JSON.parse(localStorage.getItem('user')) || {};
    } catch {
        user = {};
    }

    return (
        <header className="sticky top-0 z-30 h-20 bg-white/95 backdrop-blur border-b border-slate-200 flex items-center justify-between px-4 md:px-8">

            <div className="flex items-center gap-3">
                <div>
                    <p className="text-xs text-slate-400 font-medium">
                        BUILDTRACK / WORKSPACE
                    </p>
                    <h2 className="text-xl font-bold text-slate-800 mt-1">
                        {pageNames[location.pathname] || 'BuildTrack'}
                    </h2>
                </div>
            </div>

            <div className="flex items-center gap-3 md:gap-6">

                <div className="hidden sm:flex items-center bg-slate-100 border border-transparent focus-within:border-blue-300 focus-within:bg-white px-3 py-2.5 rounded-xl transition">
                    <Search size={18} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="bg-transparent outline-none px-2 w-32 lg:w-48 text-sm text-slate-700"
                    />
                </div>

                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative p-2.5 rounded-xl text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition"
                >
                    <Bell size={21} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
                </button>

                <div className="flex items-center gap-3 border-l border-slate-200 pl-4 md:pl-6">
                    <div className="bg-blue-50 p-2 rounded-full">
                        <UserCircle size={27} className="text-blue-600" />
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-sm font-bold text-slate-800">
                            {user.name || 'Admin'}
                        </p>
                        <p className="text-xs text-slate-500">
                            {user.role || 'Administrator'}
                        </p>
                    </div>

                    <ChevronDown size={16} className="hidden sm:block text-slate-400" />
                </div>

            </div>
        </header>
    );
};

export default Navbar;

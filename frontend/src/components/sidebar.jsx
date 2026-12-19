
import {
    LayoutDashboard, FolderKanban, ClipboardList, Users,
    Package, CalendarCheck, ShoppingCart, Wallet,
    ChartNoAxesCombined, HardHat, LogOut, ChevronRight
} from 'lucide-react';

import { NavLink, useNavigate } from 'react-router-dom';

const Sidebar = () => {
    const navigate = useNavigate();

    const menuItems = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Projects', path: '/projects', icon: FolderKanban },
        { name: 'Tasks', path: '/tasks', icon: ClipboardList },
        { name: 'Workforce', path: '/workers', icon: Users },
        { name: 'Inventory', path: '/materials', icon: Package },
        { name: 'Attendance', path: '/attendance', icon: CalendarCheck },
        { name: 'Procurement', path: '/procurement', icon: ShoppingCart },
        { name: 'Expenses', path: '/expenses', icon: Wallet },
        { name: 'Site Progress', path: '/progress', icon: ChartNoAxesCombined }
    ];

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <aside className="w-full md:w-64 md:min-h-screen bg-[#101828] text-white p-5 flex flex-col shrink-0">

            <div className="flex items-center gap-3 mb-9">
                <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-600/30">
                    <HardHat size={25} />
                </div>
                <div>
                    <h1 className="text-xl font-bold tracking-wide">BuildTrack</h1>
                    <p className="text-[10px] text-slate-400 tracking-[2px] uppercase">
                        Project Management
                    </p>
                </div>
            </div>

            <p className="text-[10px] font-bold tracking-[2px] text-slate-500 uppercase mb-4">
                Main Menu
            </p>

            <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible flex-1 pb-2 md:pb-0">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) =>
                                `group flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm whitespace-nowrap transition-all duration-200 ${
                                    isActive
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <span className="flex items-center gap-3">
                                        <Icon size={19} />
                                        {item.name}
                                    </span>
                                    {isActive && <ChevronRight size={17} />}
                                </>
                            )}
                        </NavLink>
                    );
                })}
            </nav>

            <div className="hidden md:block mt-6 p-4 rounded-xl bg-slate-800/70 border border-slate-700">
                <p className="text-sm font-semibold">BuildTrack Pro</p>
                <p className="text-xs text-slate-400 mt-1">
                    Manage your construction operations.
                </p>
            </div>

            <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 mt-5 rounded-xl text-slate-400 hover:bg-red-500/15 hover:text-red-400 transition"
            >
                <LogOut size={19} />
                Logout
            </button>

        </aside>
    );
};

export default Sidebar;

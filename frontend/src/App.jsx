
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    Outlet
} from 'react-router-dom';

import Sidebar from './components/sidebar';
import Navbar from './components/Navbar';

import Dashboard from './Pages/Dashboard';
import Projects from './Pages/Project';
import Login from './Pages/Login';
import ModulePage from './Pages/ModulePage';

const ProtectedLayout = () => {
    const token = localStorage.getItem('token');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return (
       <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
            <Sidebar />

            <div className="flex-1 min-w-0">
                <Navbar />
                <Outlet />
            </div>
        </div>
    );
};

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedLayout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/projects" element={<Projects />} />

                    <Route path="/tasks" element={<ModulePage module="tasks" />} />
                    <Route path="/workers" element={<ModulePage module="workers" />} />
                    <Route path="/materials" element={<ModulePage module="materials" />} />
                    <Route path="/attendance" element={<ModulePage module="attendance" />} />
                    <Route path="/procurement" element={<ModulePage module="procurement" />} />
                    <Route path="/expenses" element={<ModulePage module="expenses" />} />
                    <Route path="/progress" element={<ModulePage module="progress" />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

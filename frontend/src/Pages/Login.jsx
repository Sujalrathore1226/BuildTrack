
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

import {
    HardHat, Mail, Lock, Eye, EyeOff,
    ShieldCheck, Building2, User
} from 'lucide-react';

const Login = () => {
    const [isRegister, setIsRegister] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isRegister) {
                await API.post('/auth/register', {
                    name,
                    email,
                    password
                });
            }

            const response = await API.post('/auth/login', {
                email,
                password
            });

            localStorage.setItem('token', response.data.token);

            if (response.data.user) {
                localStorage.setItem(
                    'user',
                    JSON.stringify(response.data.user)
                );
            }

            navigate('/');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Something went wrong. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">

            <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-2xl">

                <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-blue-700 to-slate-950 text-white p-12">

                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-3 rounded-xl">
                            <HardHat size={30} />
                        </div>
                        <h1 className="text-3xl font-bold">BuildTrack</h1>
                    </div>

                    <div>
                        <Building2 size={55} className="mb-6 text-blue-200" />
                        <h2 className="text-4xl font-bold leading-tight">
                            Manage Construction Projects Smarter.
                        </h2>
                        <p className="text-blue-100 mt-5 leading-relaxed">
                            Track projects, manage your workforce,
                            monitor expenses and control site progress
                            from one platform.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-blue-200">
                        <ShieldCheck size={18} />
                        Secure Project Management
                    </div>

                </div>

                <div className="p-7 sm:p-12 flex flex-col justify-center">

                    <div className="md:hidden flex justify-center mb-6">
                        <div className="bg-blue-600 text-white p-3 rounded-xl">
                            <HardHat size={30} />
                        </div>
                    </div>

                    <h2 className="text-3xl font-bold text-slate-800">
                        {isRegister ? 'Create Account' : 'Welcome Back!'}
                    </h2>

                    <p className="text-slate-500 mt-2 mb-8">
                        {isRegister
                            ? 'Register to get started with BuildTrack.'
                            : 'Sign in to access your BuildTrack dashboard.'}
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {isRegister && (
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Full Name
                                </label>

                                <div className="flex items-center border border-slate-300 rounded-xl px-4 focus-within:border-blue-600">
                                    <User size={19} className="text-slate-400" />
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter your name"
                                        className="w-full p-4 outline-none text-sm"
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Email Address
                            </label>

                            <div className="flex items-center border border-slate-300 rounded-xl px-4 focus-within:border-blue-600">
                                <Mail size={19} className="text-slate-400" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full p-4 outline-none text-sm"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Password
                            </label>

                            <div className="flex items-center border border-slate-300 rounded-xl px-4 focus-within:border-blue-600">
                                <Lock size={19} className="text-slate-400" />

                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full p-4 outline-none text-sm"
                                    minLength={6}
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="text-slate-400"
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <p className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-60"
                        >
                            {loading
                                ? 'Please Wait...'
                                : isRegister
                                    ? 'Create Account'
                                    : 'Sign In to BuildTrack'}
                        </button>

                    </form>

                    <p className="text-center text-sm text-slate-500 mt-6">
                        {isRegister
                            ? 'Already have an account? '
                            : "Don't have an account? "}

                        <button
                            type="button"
                            onClick={() => {
                                setIsRegister(!isRegister);
                                setError('');
                            }}
                            className="text-blue-600 font-semibold hover:underline"
                        >
                            {isRegister ? 'Sign In' : 'Register'}
                        </button>
                    </p>

                    <p className="text-center text-xs text-slate-400 mt-8">
                        © 2026 BuildTrack. Construction Management Platform.
                    </p>

                </div>
            </div>
        </div>
    );
};

export default Login;

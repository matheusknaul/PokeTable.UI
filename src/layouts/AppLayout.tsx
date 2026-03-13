import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Layers, MonitorPlay, Library, User, LogOut } from 'lucide-react';
import { useAuthStore } from '../features/auth/store/useAuthStore';

export function AppLayout() {
    const { user, logout } = useAuthStore();
    const location = useLocation();

    const navItems = [
        { name: 'Rooms', path: '/rooms', icon: MonitorPlay },
        { name: 'Deck Builder', path: '/decks', icon: Library },
    ];

    return (
        <div className="flex h-screen bg-zinc-950 overflow-hidden">
            {/* Sidebar */}
            <div className="w-64 border-r border-zinc-800 flex flex-col bg-zinc-900/50">
                <div className="h-16 flex items-center px-6 border-b border-zinc-800">
                    <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="bg-indigo-500 text-white p-1.5 rounded-lg">
                            <Layers size={18} />
                        </div>
                        <span className="font-bold text-lg text-white">TCG Arena</span>
                    </Link>
                </div>

                <nav className="flex-1 py-6 px-3 space-y-1">
                    {navItems.map((item) => {
                        const isActive = location.pathname.startsWith(item.path);
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                        ? 'bg-zinc-800/80 text-white'
                                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
                                    }`}
                            >
                                <Icon size={18} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-zinc-800">
                    <div className="flex items-center gap-3 px-3 py-2 mb-2 rounded-lg bg-zinc-800/50 text-white">
                        <div className="h-8 w-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                            {user?.username?.charAt(0).toUpperCase() || <User size={16} />}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{user?.username}</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm font-medium text-zinc-400 hover:text-red-400 transition-colors rounded-lg hover:bg-zinc-800/50"
                    >
                        <LogOut size={16} />
                        Sign out
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <main className="flex-1 overflow-y-auto w-full">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../shared/components/Button';
import { Users, Plus, Search } from 'lucide-react';
import { Input } from '../../../shared/components/Input';

export function LobbyPage() {
    const navigate = useNavigate();

    return (
        <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Game Lobby</h1>
                    <p className="text-zinc-400">Find an open match or create your own room.</p>
                </div>
                <Button onClick={() => navigate('/rooms/create')} className="gap-2">
                    <Plus size={18} />
                    Create Room
                </Button>
            </div>

            <div className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                    <input
                        type="text"
                        placeholder="Search rooms by name or ID..."
                        className="w-full bg-zinc-950 border border-zinc-700 rounded-lg pl-10 pr-4 py-2 text-sm text-zinc-100 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((room) => (
                    <div key={room} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors group cursor-pointer" onClick={() => navigate(`/rooms/join/${room}`)}>
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="font-semibold text-lg text-white">Commander Night {room}</h3>
                            <span className="bg-emerald-500/10 text-emerald-400 text-xs px-2 py-1 rounded-md font-medium">Open</span>
                        </div>
                        <div className="flex items-center gap-4 text-zinc-400 text-sm mb-6">
                            <div className="flex items-center gap-1.5">
                                <Users size={16} />
                                <span>2/4 Players</span>
                            </div>
                        </div>
                        <Button variant="secondary" className="w-full group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all">
                            Join Match
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    );
}

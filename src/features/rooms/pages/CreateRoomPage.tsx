import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { ArrowLeft } from 'lucide-react';

export function CreateRoomPage() {
    const navigate = useNavigate();
    const [roomName, setRoomName] = useState('');

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!roomName) return;
        const roomId = Math.floor(Math.random() * 1000).toString();
        navigate(`/rooms/${roomId}`);
    };

    return (
        <div className="p-6 md:p-10 max-w-2xl mx-auto">
            <button
                onClick={() => navigate('/rooms')}
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-8"
            >
                <ArrowLeft size={16} />
                Back to Lobby
            </button>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
                <h1 className="text-2xl font-bold text-white mb-6">Create New Room</h1>

                <form onSubmit={handleCreate} className="space-y-6">
                    <Input
                        label="Room Name"
                        placeholder="e.g. Commander Night"
                        value={roomName}
                        onChange={(e) => setRoomName(e.target.value)}
                    />

                    <div className="pt-4 border-t border-zinc-800">
                        <h3 className="text-zinc-100 font-medium mb-4">Settings</h3>
                        <div className="space-y-3">
                            <label className="flex items-center gap-3 text-sm text-zinc-300">
                                <input type="checkbox" className="rounded border-zinc-700 bg-zinc-950 text-indigo-600 focus:ring-indigo-600 h-4 w-4" defaultChecked />
                                Make room private
                            </label>
                            <label className="flex items-center gap-3 text-sm text-zinc-300">
                                <input type="checkbox" className="rounded border-zinc-700 bg-zinc-950 text-indigo-600 focus:ring-indigo-600 h-4 w-4" defaultChecked />
                                Allow spectators
                            </label>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-6">
                        <Button type="button" variant="ghost" onClick={() => navigate('/rooms')}>
                            Cancel
                        </Button>
                        <Button type="submit">
                            Create Room
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

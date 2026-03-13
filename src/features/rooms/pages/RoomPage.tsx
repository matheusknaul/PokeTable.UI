import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../shared/components/Button';
import { MessageSquare, Video, Mic, MicOff, VideoOff, LayoutDashboard, Copy } from 'lucide-react';

export function RoomPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [micOn, setMicOn] = useState(true);
    const [videoOn, setVideoOn] = useState(true);

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-zinc-950">
            {/* Top Bar */}
            <div className="h-14 border-b border-zinc-800 bg-zinc-900/50 flex items-center justify-between px-4">
                <div className="flex items-center gap-4">
                    <h2 className="text-zinc-100 font-semibold">Match Room {id}</h2>
                    <button className="text-xs flex items-center gap-1.5 px-2 py-1 rounded bg-zinc-800 text-zinc-400 hover:text-white transition-colors">
                        <Copy size={12} /> ID: {id}
                    </button>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="danger" size="sm" onClick={() => navigate('/rooms')}>
                        Leave Room
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left pane - Video Grids */}
                <div className="flex-1 p-4 overflow-y-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
                        {/* Player 1 (Local) */}
                        <div className="bg-zinc-900 border border-zinc-800 rounded-xl relative overflow-hidden flex flex-col items-center justify-center min-h-[300px]">
                            {videoOn ? (
                                <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center text-zinc-600">
                                    <span>Camera Stream (WebRTC Target)</span>
                                </div>
                            ) : (
                                <div className="h-24 w-24 rounded-full bg-zinc-800 flex items-center justify-center text-3xl font-bold text-zinc-600">
                                    Me
                                </div>
                            )}
                            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10">
                                <span className="bg-black/60 backdrop-blur text-white text-xs px-2 py-1 rounded-md">You</span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setMicOn(!micOn)}
                                        className={`p-2 rounded-full backdrop-blur transition-colors ${micOn ? 'bg-black/60 text-white hover:bg-black/80' : 'bg-red-500 text-white hover:bg-red-600'}`}
                                    >
                                        {micOn ? <Mic size={16} /> : <MicOff size={16} />}
                                    </button>
                                    <button
                                        onClick={() => setVideoOn(!videoOn)}
                                        className={`p-2 rounded-full backdrop-blur transition-colors ${videoOn ? 'bg-black/60 text-white hover:bg-black/80' : 'bg-red-500 text-white hover:bg-red-600'}`}
                                    >
                                        {videoOn ? <Video size={16} /> : <VideoOff size={16} />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Player 2 (Remote) */}
                        <div className="bg-zinc-900 border border-zinc-800 rounded-xl relative overflow-hidden flex flex-col items-center justify-center min-h-[300px]">
                            <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center text-zinc-600">
                                <span>Waiting for opponent video...</span>
                            </div>
                            <div className="absolute bottom-4 left-4 z-10">
                                <span className="bg-black/60 backdrop-blur text-white text-xs px-2 py-1 rounded-md">Opponent</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right pane - Chat / Action */}
                <div className="w-80 border-l border-zinc-800 bg-zinc-900/30 lg:flex flex-col hidden">
                    {/* Tabs */}
                    <div className="flex border-b border-zinc-800">
                        <button className="flex-1 py-3 text-sm font-medium text-emerald-400 border-b-2 border-emerald-500">
                            <span className="flex items-center justify-center gap-2"><MessageSquare size={16} /> Chat</span>
                        </button>
                        <button className="flex-1 py-3 text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors">
                            <span className="flex items-center justify-center gap-2"><LayoutDashboard size={16} /> Deck</span>
                        </button>
                    </div>

                    {/* Chat content placeholder */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-4">
                        <div className="text-xs text-center text-zinc-500 my-4 border-b border-zinc-800/50 pb-2">Room created</div>
                        {/* Chat message */}
                        <div className="flex gap-2">
                            <div className="h-6 w-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs flex-shrink-0">T</div>
                            <div>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-sm font-medium text-indigo-400">System</span>
                                    <span className="text-[10px] text-zinc-500">12:00</span>
                                </div>
                                <p className="text-sm text-zinc-300">Welcome to the match room! Waiting for opponent to join.</p>
                            </div>
                        </div>
                    </div>

                    {/* Chat Input */}
                    <div className="p-4 border-t border-zinc-800">
                        <input
                            type="text"
                            placeholder="Send a message..."
                            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-indigo-500"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

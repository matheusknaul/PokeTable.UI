import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../shared/components/Button';
import { Plus, Library } from 'lucide-react';

export function DeckListPage() {
    const navigate = useNavigate();

    // Mock decks
    const decks = [
        { id: '1', name: 'Control Blue', cardCount: 60, format: 'Standard', lastUpdated: '2 hours ago' },
        { id: '2', name: 'Aggro Red', cardCount: 60, format: 'Standard', lastUpdated: '1 day ago' },
    ];

    return (
        <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">My Decks</h1>
                    <p className="text-zinc-400">Manage your card collection and build new decks.</p>
                </div>
                <Button onClick={() => navigate('/decks/new')} className="gap-2">
                    <Plus size={18} />
                    Create Deck
                </Button>
            </div>

            {decks.length === 0 ? (
                <div className="text-center py-20 bg-zinc-900 border border-zinc-800 rounded-xl">
                    <Library size={48} className="mx-auto text-zinc-600 mb-4" />
                    <h3 className="text-xl font-medium text-zinc-300">No decks yet</h3>
                    <p className="text-zinc-500 mt-2">Create your first deck to start playing.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {decks.map(deck => (
                        <div key={deck.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors cursor-pointer group" onClick={() => navigate(`/decks/${deck.id}`)}>
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="font-semibold text-lg text-white group-hover:text-indigo-400 transition-colors">{deck.name}</h3>
                                <span className="bg-zinc-800 text-zinc-300 text-xs px-2 py-1 rounded-md font-medium">{deck.format}</span>
                            </div>
                            <div className="space-y-2 text-sm text-zinc-400">
                                <p>{deck.cardCount} cards</p>
                                <p>Updated {deck.lastUpdated}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

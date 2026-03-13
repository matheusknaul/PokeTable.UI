import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { ArrowLeft, Save, Search, Plus, Minus, Trash2 } from 'lucide-react';
import { useToast } from '../../../shared/components/Toast';

interface Card {
    id: string;
    name: string;
    count: number;
}

export function DeckEditorPage() {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [deckName, setDeckName] = useState('New Deck');
    const [searchQuery, setSearchQuery] = useState('');
    const [cards, setCards] = useState<Card[]>([]);

    // Dummy card database (would come from API)
    const dummyDb = ['Fireball', 'Lightning Bolt', 'Counterspell', 'Giant Growth', 'Dark Ritual'];

    const handleAddCard = (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery) return;

        // Simulate finding card
        const existing = cards.find(c => c.name.toLowerCase() === searchQuery.toLowerCase());
        if (existing) {
            setCards(cards.map(c => c.id === existing.id ? { ...c, count: c.count + 1 } : c));
        } else {
            setCards([...cards, { id: Math.random().toString(), name: searchQuery, count: 1 }]);
        }
        setSearchQuery('');
    };

    const updateCount = (id: string, delta: number) => {
        setCards(cards.map(c => {
            if (c.id === id) {
                const newCount = Math.max(0, c.count + delta);
                return { ...c, count: newCount };
            }
            return c;
        }).filter(c => c.count > 0));
    };

    const removeCard = (id: string) => {
        setCards(cards.filter(c => c.id !== id));
    };

    const saveDeck = () => {
        const totalCount = cards.reduce((acc, c) => acc + c.count, 0);
        if (totalCount === 0) {
            toast('Cannot save empty deck', 'error');
            return;
        }
        toast('Deck saved successfully', 'success');
        navigate('/decks');
    };

    const totalCards = cards.reduce((acc, c) => acc + c.count, 0);

    return (
        <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-zinc-950">
            {/* Left Pane - Card Search and Editor */}
            <div className="flex-1 flex flex-col border-r border-zinc-800">
                <div className="p-6 border-b border-zinc-800">
                    <button
                        onClick={() => navigate('/decks')}
                        className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-6"
                    >
                        <ArrowLeft size={16} /> Back to Decks
                    </button>

                    <div className="flex items-center justify-between gap-4">
                        <input
                            type="text"
                            value={deckName}
                            onChange={e => setDeckName(e.target.value)}
                            className="text-2xl font-bold bg-transparent text-white focus:outline-none focus:border-b border-indigo-500 w-full max-w-sm"
                        />
                        <Button onClick={saveDeck} className="gap-2 shrink-0">
                            <Save size={16} /> Save Deck
                        </Button>
                    </div>
                </div>

                <div className="p-6 flex-1 overflow-y-auto">
                    <form onSubmit={handleAddCard} className="mb-8">
                        <div className="relative">
                            <Search size={18} className="absolute left-3 top-[11px] text-zinc-500" />
                            <input
                                type="text"
                                placeholder="Search card by name and press Enter..."
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                className="w-full bg-zinc-900 border border-zinc-700 rounded-lg pl-10 pr-24 py-2 text-sm text-zinc-100 focus:outline-none focus:border-indigo-500 transition-colors"
                                list="card-options"
                            />
                            <datalist id="card-options">
                                {dummyDb.map(c => <option key={c} value={c} />)}
                            </datalist>
                            <button
                                type="submit"
                                className="absolute right-1 top-1 bottom-1 px-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-md text-sm font-medium transition-colors"
                            >
                                Add
                            </button>
                        </div>
                    </form>

                    {/* Cards List */}
                    <div className="space-y-2">
                        {cards.map(card => (
                            <div key={card.id} className="flex items-center justify-between p-3 bg-zinc-900 border border-zinc-800 rounded-lg group hover:border-zinc-700 transition-colors">
                                <span className="font-medium text-zinc-100">{card.name}</span>

                                <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-1 bg-zinc-950 rounded-md p-1 border border-zinc-800">
                                        <button type="button" onClick={() => updateCount(card.id, -1)} className="p-1 hover:bg-zinc-800 rounded text-zinc-400 hover:text-white transition-colors"><Minus size={14} /></button>
                                        <span className="w-6 text-center text-sm font-medium text-white">{card.count}</span>
                                        <button type="button" onClick={() => updateCount(card.id, 1)} className="p-1 hover:bg-zinc-800 rounded text-zinc-400 hover:text-white transition-colors"><Plus size={14} /></button>
                                    </div>
                                    <button type="button" onClick={() => removeCard(card.id)} className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}

                        {cards.length === 0 && (
                            <div className="text-center py-12 text-zinc-500 text-sm">
                                No cards in deck yet. Search above to add.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Right Pane - Deck Stats */}
            <div className="w-80 bg-zinc-900/50 p-6 hidden lg:block overflow-y-auto">
                <h3 className="text-lg font-semibold text-white mb-6">Deck Stats</h3>

                <div className="space-y-6">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                        <div className="text-sm text-zinc-400 mb-1">Total Cards</div>
                        <div className={`text-2xl font-bold ${totalCards < 60 ? 'text-amber-500' : 'text-emerald-500'}`}>
                            {totalCards} <span className="text-sm font-normal text-zinc-500">/ 60</span>
                        </div>
                        {totalCards < 60 && <p className="text-xs text-amber-500/80 mt-2">Requires 60 cards for Standard format</p>}
                    </div>

                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                        <div className="text-sm text-zinc-400 mb-3">Mana Curve (Placeholder)</div>
                        <div className="flex items-end gap-2 h-24">
                            {[10, 25, 40, 60, 30, 15, 5].map((h, i) => (
                                <div key={i} className="flex-1 bg-indigo-500/20 hover:bg-indigo-500/40 rounded-t-sm transition-colors relative group" style={{ height: `${h}%` }}>
                                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs text-zinc-300 transition-opacity">
                                        {Math.floor(h / 5)}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between mt-2 text-xs text-zinc-500">
                            <span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6+</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

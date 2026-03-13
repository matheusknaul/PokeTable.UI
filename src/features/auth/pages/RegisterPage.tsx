import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { useToast } from '../../../shared/components/Toast';
import { Layers } from 'lucide-react';

export function RegisterPage() {
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { register, isLoading } = useAuthStore();
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !username || !password) {
            toast('Please fill all fields', 'error');
            return;
        }
        try {
            await register({ email, username, password });
            toast('Account created successfully!', 'success');
            navigate('/');
        } catch (err) {
            toast('Failed to register', 'error');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4">
            <div className="w-full max-w-sm space-y-8 bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl">
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 bg-indigo-500/10 text-indigo-500 rounded-xl flex items-center justify-center mb-4">
                        <Layers size={24} />
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-white mb-2">
                        Create an account
                    </h2>
                    <p className="text-sm text-zinc-400">
                        Join the platform and start playing
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Email address"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                    <Input
                        label="Username"
                        type="text"
                        placeholder="TCGMaster88"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                    <Button
                        type="submit"
                        className="w-full mt-6"
                        isLoading={isLoading}
                    >
                        Create account
                    </Button>
                </form>

                <p className="text-center text-sm text-zinc-400">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-indigo-400 hover:text-indigo-300">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}

import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';
import { ProtectedRoute } from '../shared/components/ProtectedRoute';

// Auth Pages
import { LoginPage } from '../features/auth/pages/LoginPage';
import { RegisterPage } from '../features/auth/pages/RegisterPage';

// Room Pages
import { LobbyPage } from '../features/rooms/pages/LobbyPage';
import { CreateRoomPage } from '../features/rooms/pages/CreateRoomPage';
import { RoomPage } from '../features/rooms/pages/RoomPage';

// Deck Pages
import { DeckListPage } from '../features/deck/pages/DeckListPage';
import { DeckEditorPage } from '../features/deck/pages/DeckEditorPage';

export const router = createBrowserRouter([
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path: '/register',
        element: <RegisterPage />,
    },
    {
        path: '/',
        element: (
            <ProtectedRoute>
                <AppLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                path: '/',
                element: <Navigate to="/rooms" replace />,
            },
            {
                path: 'rooms',
                element: <LobbyPage />,
            },
            {
                path: 'rooms/create',
                element: <CreateRoomPage />,
            },
            {
                path: 'decks',
                element: <DeckListPage />,
            },
            {
                path: 'decks/new',
                element: <DeckEditorPage />,
            },
            {
                path: 'decks/:id',
                element: <DeckEditorPage />,
            },
        ],
    },
    {
        path: '/rooms/join/:id',
        element: (
            <ProtectedRoute>
                <RoomPage />
            </ProtectedRoute>
        ),
    },
    {
        path: '/rooms/:id',
        element: (
            <ProtectedRoute>
                <RoomPage />
            </ProtectedRoute>
        ),
    }
]);

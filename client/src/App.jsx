import { Routes, Route } from 'react-router-dom';
import MyEvents from './pages/MyEvents';
import RootLayout from './layout/RootLayout';
import AdminUsers from './pages/AdminUsers';
import ProtectedRoute from './components/ProtectedRoute';
import MyProfile from './pages/MyProfile';
import Accueil from './pages/Accueil';
import EventList from './pages/EventList';
import EventDetail from './pages/EventDetail';
import WorkshopList from './pages/WorkshopList';
import NotFound from './pages/NotFound';

import Login from './pages/Login';
import Register from './pages/Register';
import MyAccount from './pages/Profle';
import Dashboard from './pages/admin/Dashboard';
import EventManage from './pages/admin/EventManage';
import EventCreate from './pages/admin/EventCreate';
import EventEdit from './pages/admin/EventEdit';

import WorkshopManage from './pages/admin/WorkshopManage';
import WorkshopCreate from './pages/admin/WorkshopCreate';
import WorkshopEdit from './pages/admin/WorkshopEdit';

import AdminLayout from './layout/AdminLayout';
import './index.css';
import './App.css';

export default function App() {

    return (

        <Routes>

            <Route path="/" element={<RootLayout />}>

                {/* Routes publiques */}

                <Route index element={<Accueil />} />

                <Route
                    path="events"
                    element={<EventList />}
                />

                <Route
                    path="events/:id"
                    element={<EventDetail />}
                />

                <Route
                    path="workshops"
                    element={<WorkshopList />}
                />

                <Route
                    path="login"
                    element={<Login />}
                />

                <Route
                    path="register"
                    element={<Register />}
                />

                {/* Routes protégées */}

                <Route
                    path="account"
                    element={
                        <ProtectedRoute>
                            <MyAccount />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="my-events"
                    element={
                        <ProtectedRoute>
                            <MyEvents />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="my-profile"
                    element={
                        <ProtectedRoute>
                            <MyProfile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Route>

            {/* Routes administrateur : sans la barre du haut */}
            <Route
                element={
                    <ProtectedRoute admin={true}>
                        <AdminLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    path="admin"
                    element={<Dashboard />}
                />

                <Route
                    path="admin/events"
                    element={<EventManage />}
                />

                <Route
                    path="admin/events/create"
                    element={<EventCreate />}
                />

                <Route
                    path="admin/events/:id/edit"
                    element={<EventEdit />}
                />

                <Route
                    path="admin/workshops"
                    element={<WorkshopManage />}
                />

                <Route
                    path="admin/workshops/create"
                    element={<WorkshopCreate />}
                />

                <Route
                    path="admin/workshops/:id/edit"
                    element={<WorkshopEdit />}
                />

                <Route
                    path="admin/users"
                    element={<AdminUsers />}
                />

            </Route>

        </Routes>
    );
}
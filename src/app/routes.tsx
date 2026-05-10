import { createBrowserRouter, Navigate } from 'react-router';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { AccountTypeSelection } from './pages/AccountTypeSelection';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { BusinessDashboard } from './pages/BusinessDashboard';
import { SupplierDashboard } from './pages/SupplierDashboard';
import { UserProfile } from './pages/UserProfile';
import { VerifyAccount } from './pages/VerifyAccount';
import { SettingsNew } from './pages/SettingsNew';
import { InventoryCompanies } from './pages/InventoryCompanies';
import { CompanyProducts } from './pages/CompanyProducts';
import { Messages } from './pages/Messages';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { RoleBasedDashboard } from './components/RoleBasedDashboard';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/signup/account-type',
    element: <AccountTypeSelection />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/home" replace />,
      },
      {
        path: 'home',
        element: <Home />,
      },
      {
        path: 'marketplace',
        element: <Dashboard />,
      },
      {
        path: 'dashboard',
        element: <RoleBasedDashboard />,
      },
      {
        path: 'inventory',
        element: <InventoryCompanies />,
      },
      {
        path: 'inventory/:companyId',
        element: <CompanyProducts />,
      },
      {
        path: 'messages',
        element: <Messages />,
      },
      {
        path: 'profile',
        element: <UserProfile />,
      },
      {
        path: 'profile/verify',
        element: <VerifyAccount />,
      },
      {
        path: 'settings',
        element: <SettingsNew />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

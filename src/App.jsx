import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import MainLayout from './components/MainLayout';
import Dashboard from './components/Dashboard';
import Leads from './pages/Leads';
import TeleLeads from './pages/TeleLeads';
import Projects from './pages/Projects';
import Units from './pages/Units';
import Employees from './pages/Employees';
import Sales from './pages/Sales';
import Contracts from './pages/Contracts';
import Payments from './pages/Payments';
import Tasks from './pages/Tasks';
import Maintenance from './pages/Maintenance';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Brokers from './pages/Brokers';
import Owners from './pages/Owners';
import Customers from './pages/Customers';
import DevCompanies from './pages/DevCompanies';
import Exports from './pages/Exports';
import Imports from './pages/Imports';
import Users from './pages/Users';
import Support from './pages/Support';
import { useSession } from './providers';

// module → RBAC key; gate a route unless the active role can view it.
const guarded = (module, element, fallback = '/dashboard') => {
  const Guard = () => {
    const { can } = useSession();
    if (!can(module, 'view')) return <Navigate to={fallback} replace />;
    return element;
  };
  return <Guard />;
};

const App = () => {
  const ExportsPage = () => {
    const { entity } = useParams();
    return <MainLayout><Exports entity={entity} /></MainLayout>;
  };
  const SupportPage = () => {
    const { kind } = useParams();
    return <MainLayout><Support mode={kind === 'center' ? 'center' : 'contact'} /></MainLayout>;
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
        <Route path="/leads" element={<MainLayout>{guarded('leads', <Leads />)}</MainLayout>} />
        <Route path="/teleleads" element={<MainLayout>{guarded('teleleads', <TeleLeads />)}</MainLayout>} />
        <Route path="/projects" element={<MainLayout>{guarded('inventory', <Projects />)}</MainLayout>} />
        <Route path="/units" element={<MainLayout>{guarded('inventory', <Units />)}</MainLayout>} />
        <Route path="/employees" element={<MainLayout>{guarded('employees', <Employees />)}</MainLayout>} />
        <Route path="/sales" element={<MainLayout>{guarded('sales', <Sales />)}</MainLayout>} />
        <Route path="/contracts" element={<MainLayout>{guarded('collections', <Contracts />)}</MainLayout>} />
        <Route path="/payments" element={<MainLayout>{guarded('payments', <Payments />)}</MainLayout>} />
        <Route path="/tasks" element={<MainLayout>{guarded('tasks', <Tasks />)}</MainLayout>} />
        <Route path="/maintenance" element={<MainLayout>{guarded('inventory', <Maintenance />)}</MainLayout>} />
        <Route path="/reports" element={<MainLayout>{guarded('reports', <Reports />)}</MainLayout>} />
        <Route path="/settings" element={<MainLayout>{guarded('settings', <Settings />)}</MainLayout>} />
        <Route path="/brokers" element={<MainLayout>{guarded('brokers', <Brokers />)}</MainLayout>} />
        <Route path="/owners" element={<MainLayout>{guarded('owners', <Owners />)}</MainLayout>} />
        <Route path="/customers-fresh" element={<MainLayout>{guarded('customers', <Customers mode="fresh" />)}</MainLayout>} />
        <Route path="/customers" element={<MainLayout>{guarded('customers', <Customers />)}</MainLayout>} />
        <Route path="/devcompanies" element={<MainLayout>{guarded('inventory', <DevCompanies />)}</MainLayout>} />
        <Route path="/exports" element={<MainLayout>{guarded('exports', <Exports entity="all" />)}</MainLayout>} />
        <Route path="/exports/:entity" element={<ExportsPage />} />
        <Route path="/imports" element={<MainLayout>{guarded('imports', <Imports />)}</MainLayout>} />
        <Route path="/users" element={<MainLayout>{guarded('users', <Users />)}</MainLayout>} />
        <Route path="/support/contact" element={<SupportPage />} />
        <Route path="/support/center" element={<SupportPage />} />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
};

export default App;

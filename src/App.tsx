import React, { useState } from 'react';
import Layout from './components/Layout';
import Login from './components/Login';
import ProjectManagement from './components/ProjectManagement';
import { Users, CheckSquare, BarChart3, Link } from 'lucide-react';

type View = 'dashboard' | 'project-management';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('dashboard');
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  // Show Project Management view
  if (currentView === 'project-management') {
    return (
      <Layout onLogout={handleLogout}>
        <ProjectManagement onBack={() => setCurrentView('dashboard')} />
      </Layout>
    );
  }

  // Show dashboard if logged in
  const portals = [
    {
      id: 1,
      title: 'CRM Treatment Segmentation',
      description: 'Customer Relationship Management & Treatment Analysis',
      icon: Users,
      color: 'bg-gradient-to-br from-indigo-500 to-purple-600',
      portalLink: 'Portal/KAF-CRM_Treatment-Segmentation',
      siteLink: '/portal/crm'
    },
    {
      id: 2,
      title: 'Quality Assurance Portal',
      description: 'QA Dashboard & Monitoring System with GPS Tracking',
      icon: CheckSquare,
      color: 'bg-gradient-to-br from-green-500 to-emerald-600',
      portalLink: 'Portal/KAF-QA',
      siteLink: '/portal/qa'
    },
    {
      id: 3,
      title: 'Project Management',
      description: 'Project Tracking, Budget & Resource Management',
      icon: BarChart3,
      color: 'bg-gradient-to-br from-blue-500 to-indigo-600',
      portalLink: 'Portal/KAF-PM',
      siteLink: '/portal/pm'
    }
  ];

  // Show dashboard with portal cards
  return (
    <Layout onLogout={handleLogout}>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Welcome, Admin!</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Select a portal to get started</p>
        </div>

        {/* Portal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portals.map((portal) => (
            <div
              key={portal.id}
              onClick={() => {
                if (portal.id === 3) {
                  setCurrentView('project-management');
                }
              }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer"
            >
              {/* Card Header with Icon */}
              <div className={`${portal.color} p-8 flex items-center justify-center`}>
                <portal.icon className="w-16 h-16 text-white" strokeWidth={2} />
              </div>
              
              {/* Card Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    {portal.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {portal.description}
                  </p>
                </div>

                {/* Links */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                    </svg>
                    <span>{portal.portalLink}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Link className="w-4 h-4" />
                    <span>{portal.siteLink}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default App;

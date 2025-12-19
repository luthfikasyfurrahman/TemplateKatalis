import React, { useState } from 'react';
import { ArrowLeft, Download, Database, Plus, Eye } from 'lucide-react';

interface ProjectManagementProps {
  onBack: () => void;
}

interface Project {
  name: string;
  status: string;
  phase: 'BRD' | 'FSD' | 'DEV' | 'SIT' | 'UAT' | 'Deploy';
}

const ProjectManagement: React.FC<ProjectManagementProps> = ({ onBack }) => {
  const [projects] = useState<Project[]>([
    { name: 'KAF CRM', status: 'Complete', phase: 'BRD' },
    { name: 'HR Recruitment Assistant', status: 'Complete', phase: 'BRD' },
    { name: 'Regulatory Document Alert (E-Filing Enhancement)', status: 'Complete', phase: 'BRD' },
    { name: 'LENDS', status: 'Complete', phase: 'BRD' },
    { name: 'Artificial Intelligence for Regulatory Document Reading (RAG)', status: 'Complete', phase: 'BRD' },
  ]);

  // Count projects by phase
  const phaseCount = {
    BRD: projects.filter(p => p.phase === 'BRD').length,
    FSD: projects.filter(p => p.phase === 'FSD').length,
    DEV: projects.filter(p => p.phase === 'DEV').length,
    SIT: projects.filter(p => p.phase === 'SIT').length,
    UAT: projects.filter(p => p.phase === 'UAT').length,
    Deploy: projects.filter(p => p.phase === 'Deploy').length,
  };

  const phases = [
    { name: 'BRD', label: 'BRD', count: phaseCount.BRD, color: 'bg-blue-500', textColor: 'text-blue-600' },
    { name: 'FSD', label: 'FSD', count: phaseCount.FSD, color: 'bg-purple-500', textColor: 'text-purple-600' },
    { name: 'DEV', label: 'DEV', count: phaseCount.DEV, color: 'bg-green-500', textColor: 'text-green-600' },
    { name: 'SIT', label: 'SIT', count: phaseCount.SIT, color: 'bg-orange-500', textColor: 'text-orange-600' },
    { name: 'UAT', label: 'UAT', count: phaseCount.UAT, color: 'bg-pink-500', textColor: 'text-pink-600' },
    { name: 'Deploy', label: 'Deploy', count: phaseCount.Deploy, color: 'bg-teal-500', textColor: 'text-teal-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back to Portal Gateway</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Database size={18} />
            <span>Sync to DB</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <Download size={18} />
            <span>Download Excel</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
            <Plus size={18} />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Welcome Message */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🎯</span>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Project Management</h1>
            <p className="text-gray-600 dark:text-gray-400 flex items-center gap-2 mt-1">
              Welcome back, Admin! 😊
              <span className="flex items-center gap-1">
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
                <span className="text-sm">Last sync: 19/12/2025, 11:06:22</span>
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Project Phase Distribution */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 pl-1">
          Project Phase Distribution
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {phases.map((phase) => (
            <div
              key={phase.name}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
            >
              <div className={`${phase.color} p-4 flex items-center justify-between`}>
                <h3 className="text-white font-bold text-lg">{phase.label}</h3>
                <Eye className="text-white" size={20} />
              </div>
              <div className="p-6">
                <div className="text-center">
                  <div className={`text-5xl font-bold ${phase.textColor} mb-2`}>
                    {phase.count}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400 text-sm">
                    Projects
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects List */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 pl-1">
          BRD Projects ({phaseCount.BRD})
        </h2>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-blue-500 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Project Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {projects
                  .filter(p => p.phase === 'BRD')
                  .map((project, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <td className="px-6 py-4 text-gray-900 dark:text-gray-100">
                        {project.name}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                          <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
                          {project.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="inline-flex items-center gap-2 px-4 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                          <Eye size={16} />
                          <span>View Details</span>
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectManagement;

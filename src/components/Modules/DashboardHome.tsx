import React from 'react';
import { 
  TrendingUp, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  DollarSign, 
  Users,
  FileText,
  Shield
} from 'lucide-react';
import { useAuthContext } from '../AuthProvider';
import { useTheme } from '../../contexts/ThemeContext';
import type { DashboardStats } from '../../types';

// Mock data - in real app this would come from API
const mockStats: DashboardStats = {
  totalProjects: 24,
  activeProjects: 12,
  completedProjects: 8,
  overdueProjects: 2,
  totalTasks: 156,
  completedTasks: 98,
  pendingApprovals: 7,
  safetyIncidents: 0,
  budgetUtilization: 78,
  teamUtilization: 85
};

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
  change?: string;
  trend?: 'up' | 'down';
}

function StatCard({ title, value, icon: Icon, color, change, trend }: StatCardProps) {
  const { currentTheme } = useTheme();
  
  return (
    <div className="morphism rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">{value}</p>
          {change && (
            <div className="flex items-center mt-2">
              <TrendingUp className={`h-4 w-4 ${
                trend === 'up' ? 'text-green-500' : 'text-red-500'
              }`} />
              <span className={`text-sm ml-1 ${
                trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {change}
              </span>
            </div>
          )}
        </div>
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300"
          style={{ background: currentTheme.gradients.primary }}
        >
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
}

export function DashboardHome() {
  const { user, hasRole, hasAnyRole } = useAuthContext();
  const { currentTheme } = useTheme();

  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getRoleSpecificStats = () => {
    if (hasRole('administrator')) {
      return [
        { title: 'Total Projects', value: mockStats.totalProjects, icon: FileText, color: 'bg-blue-600', change: '+2 this month', trend: 'up' as const },
        { title: 'Active Projects', value: mockStats.activeProjects, icon: Clock, color: 'bg-orange-500', change: '+1 this week', trend: 'up' as const },
        { title: 'Team Utilization', value: `${mockStats.teamUtilization}%`, icon: Users, color: 'bg-green-600', change: '+5%', trend: 'up' as const },
        { title: 'Budget Utilization', value: `${mockStats.budgetUtilization}%`, icon: DollarSign, color: 'bg-purple-600', change: '-2%', trend: 'down' as const }
      ];
    }
    
    if (hasRole('project_manager')) {
      return [
        { title: 'My Projects', value: 8, icon: FileText, color: 'bg-blue-600', change: '+1 this month', trend: 'up' as const },
        { title: 'Active Tasks', value: 24, icon: Clock, color: 'bg-orange-500', change: 'On track', trend: 'up' as const },
        { title: 'Completed Tasks', value: mockStats.completedTasks, icon: CheckCircle, color: 'bg-green-600', change: '+12 this week', trend: 'up' as const },
        { title: 'Pending Approvals', value: mockStats.pendingApprovals, icon: AlertTriangle, color: 'bg-red-500' }
      ];
    }
    
    if (hasRole('safety_officer')) {
      return [
        { title: 'Safety Incidents', value: mockStats.safetyIncidents, icon: Shield, color: 'bg-green-600', change: '0 this month', trend: 'up' as const },
        { title: 'Pending JSAs', value: 3, icon: FileText, color: 'bg-orange-500' },
        { title: 'Active PTWs', value: 5, icon: CheckCircle, color: 'bg-blue-600' },
        { title: 'Safety Audits Due', value: 2, icon: AlertTriangle, color: 'bg-red-500' }
      ];
    }

    if (hasRole('client')) {
      return [
        { title: 'My Projects', value: 3, icon: FileText, color: 'bg-blue-600' },
        { title: 'Projects On Track', value: 2, icon: CheckCircle, color: 'bg-green-600' },
        { title: 'Pending Invoices', value: 1, icon: DollarSign, color: 'bg-orange-500' },
        { title: 'Documents Updated', value: 7, icon: FileText, color: 'bg-purple-600', change: 'This week', trend: 'up' as const }
      ];
    }

    // Default stats for other roles
    return [
      { title: 'My Tasks', value: 12, icon: CheckCircle, color: 'bg-blue-600', change: '+3 today', trend: 'up' as const },
      { title: 'Completed', value: 8, icon: CheckCircle, color: 'bg-green-600' },
      { title: 'In Progress', value: 4, icon: Clock, color: 'bg-orange-500' },
      { title: 'Due Soon', value: 2, icon: AlertTriangle, color: 'bg-red-500' }
    ];
  };

  const recentActivity = [
    { id: 1, action: 'JSA approved for Project Alpha', time: '2 hours ago', type: 'approval' },
    { id: 2, action: 'New task assigned: Equipment inspection', time: '4 hours ago', type: 'task' },
    { id: 3, action: 'Project Beta milestone completed', time: '6 hours ago', type: 'milestone' },
    { id: 4, action: 'Budget variance report generated', time: '1 day ago', type: 'report' }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div 
        className="rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden"
        style={{ background: currentTheme.gradients.primary }}
      >
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        <div className="relative z-10">
        <h1 className="text-2xl font-bold">
          {getWelcomeMessage()}, {user?.firstName}!
        </h1>
          <p className="text-white/90 mt-2 text-lg">
          Here's what's happening with your projects today.
        </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {getRoleSpecificStats().map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
            change={stat.change}
            trend={stat.trend}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="morphism rounded-2xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-white/20 dark:hover:bg-white/10 rounded-xl transition-all duration-300">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'approval' ? 'bg-green-500' :
                  activity.type === 'task' ? 'bg-blue-500' :
                  activity.type === 'milestone' ? 'bg-purple-500' :
                  'bg-orange-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{activity.action}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="morphism rounded-2xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {hasAnyRole(['administrator', 'project_manager']) && (
              <button 
                className="p-4 text-left glass rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                style={{ '--tw-bg-opacity': '0.2' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${currentTheme.colors.primary}20`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '';
                }}
              >
                <FileText className="h-5 w-5 mb-2" style={{ color: currentTheme.colors.primary }} />
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">New Project</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Create project</p>
              </button>
            )}
            {hasAnyRole(['administrator', 'project_manager', 'safety_officer']) && (
              <button 
                className="p-4 text-left glass rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${currentTheme.colors.secondary}20`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '';
                }}
              >
                <Shield className="h-5 w-5 mb-2" style={{ color: currentTheme.colors.secondary }} />
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Create JSA</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Safety analysis</p>
              </button>
            )}
            <button 
              className="p-4 text-left glass rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${currentTheme.colors.accent}20`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '';
              }}
            >
              <FileText className="h-5 w-5 mb-2" style={{ color: currentTheme.colors.accent }} />
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">View Documents</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Browse files</p>
            </button>
            <button 
              className="p-4 text-left glass rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${currentTheme.colors.warning}20`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '';
              }}
            >
              <Clock className="h-5 w-5 text-orange-600 mb-2" />
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Time Tracking</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Log hours</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
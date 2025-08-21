import React from 'react';
import { BarChart3, FolderOpen, Briefcase, FlaskRound as Flask, Shield, DollarSign, FileText, CheckSquare, Users, Home, ChevronRight, Settings, CheckCircle2, UserCheck, Kanban, Bot, Package } from 'lucide-react';
import { useAuthContext } from '../AuthProvider';
import { useTheme } from '../../contexts/ThemeContext';
import type { UserRole } from '../../types';

interface SidebarProps {
  activeModule: string;
  onModuleChange: (module: any) => void;
  collapsed: boolean;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  roles: UserRole[];
  badge?: string;
}

const menuItems: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, roles: ['administrator', 'project_manager', 'safety_officer', 'qa_qc_engineer', 'personnel', 'client'] },
  { id: 'projects', label: 'Project Management', icon: Briefcase, roles: ['administrator', 'project_manager', 'safety_officer', 'qa_qc_engineer', 'personnel', 'client'] },
  { id: 'tasks', label: 'Task Management', icon: Kanban, roles: ['administrator', 'project_manager', 'safety_officer', 'qa_qc_engineer', 'personnel'] },
  { id: 'resources', label: 'Resource Management', icon: UserCheck, roles: ['administrator', 'project_manager'] },
  { id: 'catalyst', label: 'Catalyst Operations', icon: Flask, roles: ['administrator', 'project_manager', 'personnel'] },
  { id: 'hse', label: 'HSE Management', icon: Shield, roles: ['administrator', 'project_manager', 'safety_officer', 'qa_qc_engineer', 'personnel'], badge: '3' },
  { id: 'quality', label: 'Quality Control', icon: CheckCircle2, roles: ['administrator', 'project_manager', 'qa_qc_engineer'] },
  { id: 'procurement', label: 'Procurement', icon: BarChart3, roles: ['administrator', 'project_manager'] },
  { id: 'finance', label: 'Finance', icon: DollarSign, roles: ['administrator', 'project_manager', 'client'] },
  { id: 'inventory', label: 'Inventory & Warehouse', icon: Package, roles: ['administrator', 'project_manager', 'qa_qc_engineer'] },
  { id: 'documents', label: 'Document Repository', icon: FileText, roles: ['administrator', 'project_manager', 'safety_officer', 'qa_qc_engineer', 'personnel'] },
  { id: 'mobilization', label: 'Pre-Mobilization', icon: CheckSquare, roles: ['administrator', 'project_manager', 'safety_officer', 'qa_qc_engineer'] },
  { id: 'users', label: 'User Management', icon: Users, roles: ['administrator'] },
  { id: 'ai-agent', label: 'AI Assistant', icon: Bot, roles: ['administrator', 'project_manager', 'safety_officer', 'qa_qc_engineer', 'personnel', 'client'], badge: 'AI' },
  { id: 'settings', label: 'Settings', icon: Settings, roles: ['administrator', 'project_manager', 'safety_officer', 'qa_qc_engineer', 'personnel', 'client'] }
];

export function Sidebar({ activeModule, onModuleChange, collapsed }: SidebarProps) {
  const { user, hasAnyRole } = useAuthContext();
  const { currentTheme } = useTheme();

  const filteredMenuItems = menuItems.filter(item => 
    hasAnyRole(item.roles)
  );

  return (
    <aside className={`fixed left-0 top-16 h-[calc(100vh-4rem)] glass-card border-r border-white/20 dark:border-gray-700/50 transition-all duration-300 z-40 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="flex flex-col h-full">
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onModuleChange(item.id)}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 group ${
                  isActive
                    ? 'text-white shadow-lg transform scale-105'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
                style={isActive ? {
                  background: currentTheme.gradients.primary,
                  borderRight: `2px solid ${currentTheme.colors.primary}`,
                } : {}}
                title={collapsed ? item.label : ''}
              >
                <Icon className={`flex-shrink-0 h-5 w-5 ${
                  isActive ? 'text-white' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-400'
                }`} />
                {!collapsed && (
                  <>
                    <span className="ml-3 truncate">{item.label}</span>
                    <div className="ml-auto flex items-center space-x-2">
                      {item.badge && (
                        <span 
                          className="text-white text-xs rounded-full px-2 py-1 animate-pulse"
                          style={{ background: currentTheme.gradients.secondary }}
                        >
                          {item.badge}
                        </span>
                      )}
                      {isActive && (
                        <ChevronRight className="h-4 w-4 text-white" />
                      )}
                    </div>
                  </>
                )}
              </button>
            );
          })}
        </nav>
        
        {!collapsed && (
          <div className="p-4 border-t border-white/20 dark:border-gray-700/50">
            <div className="morphism rounded-xl p-3">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
                    style={{ background: currentTheme.gradients.primary }}
                  >
                    <span className="text-white text-sm font-medium">
                      {user?.firstName?.[0]}{user?.lastName?.[0]}
                    </span>
                  </div>
                </div>
                <div className="ml-3 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                    {user?.jobTitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
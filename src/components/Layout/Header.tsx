import React from 'react';
import { 
  Bell, 
  Search, 
  Menu, 
  User, 
  Settings, 
  LogOut,
  ChevronDown,
  ChevronRight,
  Building2,
  Moon,
  Sun,
  Palette
} from 'lucide-react';
import { useAuthContext } from '../AuthProvider';
import { useTheme } from '../../contexts/ThemeContext';

interface HeaderProps {
  onToggleSidebar: () => void;
  sidebarCollapsed: boolean;
  onModuleChange?: (module: string) => void;
}

export function Header({ onToggleSidebar, sidebarCollapsed, onModuleChange }: HeaderProps) {
  const { user, logout } = useAuthContext();
  const { isDarkMode, toggleDarkMode, currentTheme } = useTheme();
  const [showUserMenu, setShowUserMenu] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);

  const handleNotificationClick = (notification: any) => {
    if (onModuleChange) {
      onModuleChange(notification.module);
    }
    setShowNotifications(false);
  };

  const formatRole = (role: string) => {
    return role.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const notifications = [
    { 
      id: 1, 
      message: 'New JSA requires approval', 
      type: 'urgent',
      module: 'hse',
      description: 'JSA-2024-003 needs safety officer approval'
    },
    { 
      id: 2, 
      message: 'Goods awaiting QA/QC inspection', 
      type: 'warning',
      module: 'inventory',
      description: 'Catalyst shipment from Shell Energy needs quality inspection'
    },
    { 
      id: 3, 
      message: 'Purchase Order pending approval', 
      type: 'urgent',
      module: 'procurement',
      description: 'PO-2024-005 awaiting procurement manager approval'
    },
    { 
      id: 4, 
      message: 'Project milestone completed', 
      type: 'success',
      module: 'projects',
      description: 'Reactor Catalyst Replacement - Phase 2 completed'
    },
    { 
      id: 5, 
      message: 'Budget variance detected', 
      type: 'warning',
      module: 'finance',
      description: 'Project Alpha exceeded budget by 15%'
    }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/20 dark:border-gray-700/50">
      <div className="flex items-center justify-between h-16 px-4">
        {/* Left section */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-xl hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
          >
            <Menu className="h-5 w-5 text-gray-700 dark:text-gray-300" />
          </button>
          
          {!sidebarCollapsed && (
            <div className="flex items-center space-x-3">
              <div 
                className="rounded-xl w-8 h-8 flex items-center justify-center shadow-lg animate-glow"
                style={{ background: currentTheme.gradients.primary }}
              >
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gradient">CMSL IMS Pro</h1>
              </div>
            </div>
          )}
        </div>

        {/* Center section - Search */}
        <div className="flex-1 max-w-lg mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400" />
            <input
              type="text"
              placeholder="Search projects, documents, tasks..."
              className="w-full pl-10 pr-4 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-4">
          {/* Dark mode toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 relative group"
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5 text-yellow-500" />
            ) : (
              <Moon className="h-5 w-5 text-gray-700" />
            )}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </div>
          </button>
          
          {/* Theme indicator */}
          <div className="flex items-center space-x-2 px-3 py-2 rounded-xl glass">
            <Palette className="h-4 w-4 text-gray-600 dark:text-gray-400" />
            <span className="text-sm text-gray-700 dark:text-gray-300 hidden sm:block">{currentTheme.name}</span>
          </div>
          
          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-xl hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 relative"
            >
              <Bell className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              <span 
                className="absolute -top-1 -right-1 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center animate-pulse"
                style={{ background: currentTheme.gradients.secondary }}
              >
                {notifications.length}
              </span>
            </button>
            
            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 morphism rounded-xl shadow-2xl py-2 z-50 max-h-96 overflow-y-auto">
                <div className="px-4 py-2 border-b border-white/20 dark:border-gray-700/50">
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">Notifications</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{notifications.length} new notifications</p>
                </div>
                <div className="py-2">
                  {notifications.map((notification) => (
                    <button 
                      key={notification.id} 
                      onClick={() => handleNotificationClick(notification)}
                      className="w-full text-left px-4 py-3 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 border-l-4 border-transparent hover:border-blue-500 cursor-pointer"
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          notification.type === 'urgent' ? 'bg-red-500' :
                          notification.type === 'success' ? 'bg-green-500' :
                          notification.type === 'warning' ? 'bg-yellow-500' :
                          'bg-blue-500'
                        }`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                            {notification.description}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            Just now
                          </p>
                        </div>
                        <div className="text-blue-500 dark:text-blue-400">
                          <ChevronRight className="h-4 w-4" />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="px-4 py-2 border-t border-white/20 dark:border-gray-700/50">
                  <button className="w-full text-center text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-3 p-2 rounded-xl hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
            >
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
                style={{ background: currentTheme.gradients.primary }}
              >
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{formatRole(user?.role || '')}</p>
              </div>
              <ChevronDown className="h-4 w-4 text-gray-600 dark:text-gray-400" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 morphism rounded-xl shadow-2xl py-1 z-50">
                <div className="px-4 py-2 border-b border-white/20 dark:border-gray-700/50">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{user?.firstName} {user?.lastName}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{user?.email}</p>
                </div>
                <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300">
                  <Settings className="h-4 w-4 mr-3" />
                  Settings
                </button>
                <button 
                  onClick={() => {
                    logout();
                    setShowUserMenu(false);
                  }}
                  className="flex items-center w-full px-4 py-2 text-sm text-red-500 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  <LogOut className="h-4 w-4 mr-3" />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Click outside to close dropdowns */}
      {(showNotifications || showUserMenu) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setShowNotifications(false);
            setShowUserMenu(false);
          }}
        />
      )}
    </header>
  );
}
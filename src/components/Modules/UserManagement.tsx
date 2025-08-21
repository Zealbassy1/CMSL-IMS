import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Settings, 
  Shield, 
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  Mail,
  Phone,
  Calendar,
  Award,
  CheckCircle,
  AlertTriangle,
  Clock
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  jobTitle: string;
  status: 'active' | 'inactive' | 'pending';
  lastLogin: string;
  createdAt: string;
  certifications: string[];
  projects: number;
}

const mockUsers: User[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Administrator',
    email: 'admin@cmsl.com',
    phone: '+234-801-234-5678',
    role: 'administrator',
    department: 'IT',
    jobTitle: 'System Administrator',
    status: 'active',
    lastLogin: '2024-02-22T10:30:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    certifications: ['System Admin', 'Security'],
    projects: 12
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'pm@cmsl.com',
    phone: '+234-801-234-5679',
    role: 'project_manager',
    department: 'Operations',
    jobTitle: 'Senior Project Manager',
    status: 'active',
    lastLogin: '2024-02-22T09:15:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    certifications: ['PMP', 'NEBOSH'],
    projects: 8
  },
  {
    id: '3',
    firstName: 'Michael',
    lastName: 'Roberts',
    email: 'safety@cmsl.com',
    phone: '+234-801-234-5680',
    role: 'safety_officer',
    department: 'Safety',
    jobTitle: 'HSE Officer',
    status: 'active',
    lastLogin: '2024-02-21T16:45:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    certifications: ['NEBOSH', 'IOSH'],
    projects: 6
  },
  {
    id: '4',
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'qa@cmsl.com',
    phone: '+234-801-234-5681',
    role: 'qa_qc_engineer',
    department: 'Quality',
    jobTitle: 'QA/QC Engineer',
    status: 'active',
    lastLogin: '2024-02-22T08:20:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    certifications: ['ISO 9001 Lead Auditor'],
    projects: 4
  },
  {
    id: '5',
    firstName: 'David',
    lastName: 'Wilson',
    email: 'tech@cmsl.com',
    phone: '+234-801-234-5682',
    role: 'personnel',
    department: 'Operations',
    jobTitle: 'Field Technician',
    status: 'active',
    lastLogin: '2024-02-21T14:30:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    certifications: ['CompEx', 'H2S'],
    projects: 3
  },
  {
    id: '6',
    firstName: 'Lisa',
    lastName: 'Thompson',
    email: 'client@petromax.com',
    phone: '+234-801-234-5683',
    role: 'client',
    department: 'Operations',
    jobTitle: 'Operations Manager',
    status: 'pending',
    lastLogin: '2024-02-20T12:00:00Z',
    createdAt: '2024-02-15T00:00:00Z',
    certifications: [],
    projects: 2
  }
];

const getRoleColor = (role: string) => {
  switch (role) {
    case 'administrator': return 'bg-red-100 text-red-800';
    case 'project_manager': return 'bg-blue-100 text-blue-800';
    case 'safety_officer': return 'bg-green-100 text-green-800';
    case 'qa_qc_engineer': return 'bg-purple-100 text-purple-800';
    case 'personnel': return 'bg-yellow-100 text-yellow-800';
    case 'client': return 'bg-gray-100 text-gray-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return 'bg-green-100 text-green-800';
    case 'inactive': return 'bg-red-100 text-red-800';
    case 'pending': return 'bg-yellow-100 text-yellow-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const formatRole = (role: string) => {
  return role.split('_').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
};

export function UserManagement() {
  const { currentTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'users' | 'roles' | 'permissions' | 'activity'>('users');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const activeUsers = mockUsers.filter(u => u.status === 'active').length;
  const pendingUsers = mockUsers.filter(u => u.status === 'pending').length;
  const totalProjects = mockUsers.reduce((sum, u) => sum + u.projects, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">User Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage user accounts and role assignments</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="text-white px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          style={{ background: currentTheme.gradients.button }}
        >
          <UserPlus className="h-4 w-4" />
          <span>Add User</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Users</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{mockUsers.length}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.gradients.primary }}
            >
              <Users className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Users</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{activeUsers}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.success }}
            >
              <CheckCircle className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{pendingUsers}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.warning }}
            >
              <Clock className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Projects</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{totalProjects}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.gradients.secondary }}
            >
              <Settings className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="morphism rounded-2xl shadow-xl">
        <div className="border-b border-white/20 dark:border-gray-700/50">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('users')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'users'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'users' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Users
            </button>
            <button
              onClick={() => setActiveTab('roles')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'roles'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'roles' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Roles & Permissions
            </button>
            <button
              onClick={() => setActiveTab('permissions')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'permissions'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'permissions' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Access Control
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'activity'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'activity' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Activity Log
            </button>
          </nav>
        </div>

        {/* Search and Filters */}
        <div className="p-6 border-b border-white/20 dark:border-gray-700/50">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                />
              </div>
            </div>
            <div className="flex space-x-4">
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="px-4 py-3 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
              >
                <option value="all">All Roles</option>
                <option value="administrator">Administrator</option>
                <option value="project_manager">Project Manager</option>
                <option value="safety_officer">Safety Officer</option>
                <option value="qa_qc_engineer">QA/QC Engineer</option>
                <option value="personnel">Personnel</option>
                <option value="client">Client</option>
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-3 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'users' && (
            <div className="space-y-4">
              {filteredUsers.map((user) => (
                <div key={user.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                        style={{ background: currentTheme.gradients.primary }}
                      >
                        <span className="text-white font-medium">
                          {user.firstName[0]}{user.lastName[0]}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            {user.firstName} {user.lastName}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                            {formatRole(user.role)}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                            {user.status}
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-3">{user.jobTitle} • {user.department}</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center space-x-2">
                            <Mail className="h-4 w-4" />
                            <span>{user.email}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Phone className="h-4 w-4" />
                            <span>{user.phone}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4" />
                            <span>Last login: {new Date(user.lastLogin).toLocaleDateString()}</span>
                          </div>
                        </div>
                        {user.certifications.length > 0 && (
                          <div className="mt-3">
                            <div className="flex flex-wrap gap-2">
                              {user.certifications.map((cert, index) => (
                                <span key={index} className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                                  <Award className="h-3 w-3" />
                                  <span>{cert}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'roles' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <Shield className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.error }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Administrator</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Full system access and user management</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">User Management</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">System Configuration</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">All Module Access</span>
                  </div>
                </div>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <Users className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.primary }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Project Manager</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Project oversight and team coordination</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Project Management</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Resource Management</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Financial Reports</span>
                  </div>
                </div>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <Shield className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.success }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Safety Officer</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Safety compliance and risk management</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">IMS System</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Safety Reports</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Incident Management</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'permissions' && (
            <div className="text-center py-12">
              <Shield className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Access Control Matrix</h3>
              <p className="text-gray-600 dark:text-gray-400">Detailed permission management and access control coming soon.</p>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="text-center py-12">
              <Clock className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Activity Log</h3>
              <p className="text-gray-600 dark:text-gray-400">User activity tracking and audit logs coming soon.</p>
            </div>
          )}

          {filteredUsers.length === 0 && activeTab === 'users' && (
            <div className="text-center py-12">
              <Users className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-lg">No users found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Create User Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Add New User</h2>
            <form 
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setShowCreateModal(false);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter first name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter last name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter email address"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter phone number"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Role
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Role</option>
                    <option value="administrator">Administrator</option>
                    <option value="project_manager">Project Manager</option>
                    <option value="safety_officer">Safety Officer</option>
                    <option value="qa_qc_engineer">QA/QC Engineer</option>
                    <option value="personnel">Personnel</option>
                    <option value="client">Client</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter department"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Job Title
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter job title"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Status
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    defaultValue="active"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Certifications (comma-separated)
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="NEBOSH, CompEx, H2S"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-6 py-2 glass rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: currentTheme.gradients.button }}
                >
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
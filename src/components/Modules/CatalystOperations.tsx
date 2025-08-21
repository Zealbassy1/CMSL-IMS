import React, { useState } from 'react';
import { FlaskRound as Flask, Plus, Search, Calendar, Clock, CheckCircle, AlertTriangle, Thermometer, Activity, Filter, Download, X, User } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

// Mock personnel data - in real app this would come from API
const mockPersonnel = [
  { id: 'user-1', name: 'John Smith', role: 'Senior Technician', certifications: ['NEBOSH', 'CompEx', 'H2S'] },
  { id: 'user-2', name: 'Sarah Davis', role: 'QA/QC Engineer', certifications: ['ISO 9001 Lead Auditor', 'ASNT Level II'] },
  { id: 'user-3', name: 'Mike Johnson', role: 'Safety Officer', certifications: ['NEBOSH', 'IOSH', 'First Aid'] },
  { id: 'user-4', name: 'Emily Wilson', role: 'Field Technician', certifications: ['CompEx', 'H2S', 'Confined Space'] },
  { id: 'user-5', name: 'David Brown', role: 'Equipment Operator', certifications: ['Crane Operator', 'Forklift', 'Safety Training'] },
  { id: 'user-6', name: 'Lisa Thompson', role: 'Project Coordinator', certifications: ['PMP', 'Safety Management'] },
  { id: 'user-7', name: 'Tom Wilson', role: 'Maintenance Specialist', certifications: ['Mechanical', 'Electrical', 'Safety'] },
  { id: 'user-8', name: 'Anna Garcia', role: 'Environmental Specialist', certifications: ['Environmental Management', 'Waste Management'] }
];

interface CatalystJob {
  id: string;
  jobNumber: string;
  clientName: string;
  vesselId: string;
  catalystType: string;
  operation: 'loading' | 'unloading' | 'replacement' | 'inspection';
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  scheduledDate: string;
  completionDate?: string;
  temperature: number;
  pressure: number;
  volume: number;
  location: string;
  assignedTeam: string[];
  notes: string;
}

const mockCatalystJobs: CatalystJob[] = [
  {
    id: '1',
    jobNumber: 'CAT-2024-001',
    clientName: 'Shell Energy',
    vesselId: 'R-101',
    catalystType: 'Hydrodesulfurization Catalyst',
    operation: 'replacement',
    status: 'in_progress',
    scheduledDate: '2024-02-20',
    temperature: 450,
    pressure: 35,
    volume: 1200,
    location: 'Houston, TX',
    assignedTeam: ['John Smith', 'Mike Johnson'],
    notes: 'Pre-reduction required before loading'
  },
  {
    id: '2',
    jobNumber: 'CAT-2024-002',
    clientName: 'ExxonMobil',
    vesselId: 'R-205',
    catalystType: 'Reforming Catalyst',
    operation: 'loading',
    status: 'scheduled',
    scheduledDate: '2024-02-25',
    temperature: 0,
    pressure: 0,
    volume: 800,
    location: 'Baton Rouge, LA',
    assignedTeam: ['Sarah Davis', 'Tom Wilson'],
    notes: 'Client inspection required before start'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'scheduled': return 'bg-blue-100 text-blue-800';
    case 'in_progress': return 'bg-orange-100 text-orange-800';
    case 'completed': return 'bg-green-100 text-green-800';
    case 'cancelled': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getOperationColor = (operation: string) => {
  switch (operation) {
    case 'loading': return 'text-green-600';
    case 'unloading': return 'text-orange-600';
    case 'replacement': return 'text-blue-600';
    case 'inspection': return 'text-purple-600';
    default: return 'text-gray-600';
  }
};

export function CatalystOperations() {
  const { currentTheme } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedOperation, setSelectedOperation] = useState('all');
  const [activeTab, setActiveTab] = useState<'operations' | 'schedule' | 'reports'>('operations');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedTeamMembers, setSelectedTeamMembers] = useState<string[]>([]);
  const [showPersonnelDropdown, setShowPersonnelDropdown] = useState(false);

  const filteredJobs = mockCatalystJobs.filter(job => {
    const matchesSearch = job.jobNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.vesselId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || job.status === selectedStatus;
    const matchesOperation = selectedOperation === 'all' || job.operation === selectedOperation;
    
    return matchesSearch && matchesStatus && matchesOperation;
  });

  const handleTeamMemberToggle = (memberId: string) => {
    setSelectedTeamMembers(prev => 
      prev.includes(memberId) 
        ? prev.filter(id => id !== memberId)
        : [...prev, memberId]
    );
  };

  const removeTeamMember = (memberId: string) => {
    setSelectedTeamMembers(prev => prev.filter(id => id !== memberId));
  };

  const getSelectedMemberNames = () => {
    return selectedTeamMembers.map(id => 
      mockPersonnel.find(p => p.id === id)?.name || ''
    ).filter(Boolean);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Catalyst Operations</h1>
          <p className="text-gray-600">Manage catalyst handling operations and workflows</p>
        </div>
        <button 
          onClick={() => setShowScheduleModal(true)}
          className="text-white px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          style={{ background: currentTheme.gradients.button }}
        >
          <Plus className="h-4 w-4" />
          <span>Schedule Operation</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Operations</p>
              <p className="text-2xl font-bold text-gray-900">{mockCatalystJobs.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Flask className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockCatalystJobs.filter(j => j.status === 'in_progress').length}
              </p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Scheduled</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockCatalystJobs.filter(j => j.status === 'scheduled').length}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Calendar className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockCatalystJobs.filter(j => j.status === 'completed').length}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by job number, client, or vessel..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex space-x-4">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="scheduled">Scheduled</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={selectedOperation}
              onChange={(e) => setSelectedOperation(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Operations</option>
              <option value="loading">Loading</option>
              <option value="unloading">Unloading</option>
              <option value="replacement">Replacement</option>
              <option value="inspection">Inspection</option>
            </select>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="morphism rounded-2xl shadow-xl">
        <div className="border-b border-white/20 dark:border-gray-700/50">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('operations')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'operations'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'operations' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Active Operations
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'schedule'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'schedule' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Schedule
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'reports'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'reports' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Reports
            </button>
          </nav>
        </div>


        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'operations' && (
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <div key={job.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{job.jobNumber}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                          {job.status.replace('_', ' ')}
                        </span>
                        <span className={`text-sm font-medium ${getOperationColor(job.operation)}`}>
                          {job.operation}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-3">{job.clientName} - Vessel {job.vesselId}</p>
                      
                      {/* Operation Details Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-4">
                        <div className="glass rounded-lg p-3">
                          <div className="flex items-center space-x-2 mb-1">
                            <Flask className="h-4 w-4 text-blue-600" />
                            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Catalyst Type</span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{job.catalystType}</p>
                        </div>
                        
                        <div className="glass rounded-lg p-3">
                          <div className="flex items-center space-x-2 mb-1">
                            <Calendar className="h-4 w-4 text-green-600" />
                            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Scheduled</span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                            {new Date(job.scheduledDate).toLocaleDateString()}
                          </p>
                        </div>
                        
                        <div className="glass rounded-lg p-3">
                          <div className="flex items-center space-x-2 mb-1">
                            <Thermometer className="h-4 w-4 text-red-600" />
                            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Temperature</span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{job.temperature}°C</p>
                        </div>
                        
                        <div className="glass rounded-lg p-3">
                          <div className="flex items-center space-x-2 mb-1">
                            <Activity className="h-4 w-4 text-purple-600" />
                            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Pressure</span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{job.pressure} bar</p>
                        </div>
                        
                        <div className="glass rounded-lg p-3">
                          <div className="flex items-center space-x-2 mb-1">
                            <Flask className="h-4 w-4 text-orange-600" />
                            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Volume</span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{job.volume} kg</p>
                        </div>
                      </div>

                      {/* Team and Notes */}
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Assigned Team:</p>
                          <div className="flex space-x-2">
                            {job.assignedTeam.map((member, index) => (
                              <span key={index} className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs px-2 py-1 rounded-full">
                                {member}
                              </span>
                            ))}
                          </div>
                        </div>
                        {job.notes && (
                          <div className="max-w-xs">
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Notes:</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 italic">{job.notes}</p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="ml-4 flex flex-col space-y-2">
                      <button 
                        className="text-white px-3 py-1 rounded text-sm transition-all duration-300 shadow-lg hover:shadow-xl"
                        style={{ background: currentTheme.gradients.primary }}
                      >
                        View Details
                      </button>
                      <button className="glass text-gray-700 dark:text-gray-300 px-3 py-1 rounded text-sm transition-all duration-300 hover:bg-white/20 dark:hover:bg-white/10">
                        <Download className="h-4 w-4 inline mr-1" />
                        Report
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="text-center py-12">
              <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Operation Schedule</h3>
              <p className="text-gray-600 dark:text-gray-400">Interactive scheduling calendar for catalyst operations coming soon.</p>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="text-center py-12">
              <Download className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Operation Reports</h3>
              <p className="text-gray-600 dark:text-gray-400">Comprehensive reporting and analytics for catalyst operations coming soon.</p>
            </div>
          )}

          {filteredJobs.length === 0 && activeTab === 'operations' && (
            <div className="text-center py-12">
              <Flask className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No catalyst operations found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Schedule Operation Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Schedule Catalyst Operation</h2>
            <form 
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                setSelectedTeamMembers([]);
                setShowScheduleModal(false);
                // Here you would typically save the operation
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Job Number
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="CAT-2024-XXX"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Client Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Client name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Vessel ID
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="R-101"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Operation Type
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Operation</option>
                    <option value="loading">Loading</option>
                    <option value="unloading">Unloading</option>
                    <option value="replacement">Replacement</option>
                    <option value="inspection">Inspection</option>
                    <option value="repairs">Repairs</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Catalyst Type
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Hydrodesulfurization Catalyst"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Scheduled Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Houston, TX"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Volume (kg)
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="1200"
                    min="1"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Operating Temperature (°C)
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="450"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Operating Pressure (bar)
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="35"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Status
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    defaultValue="scheduled"
                  >
                    <option value="scheduled">Scheduled</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Assigned Team Members
                </label>
                
                {/* Selected Team Members Display */}
                {selectedTeamMembers.length > 0 && (
                  <div className="mb-3 flex flex-wrap gap-2">
                    {selectedTeamMembers.map(memberId => {
                      const member = mockPersonnel.find(p => p.id === memberId);
                      return member ? (
                        <div key={memberId} className="flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-3 py-1 rounded-full text-sm">
                          <User className="h-3 w-3" />
                          <span>{member.name}</span>
                          <button
                            type="button"
                            onClick={() => removeTeamMember(memberId)}
                            className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200 transition-colors"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ) : null;
                    })}
                  </div>
                )}
                
                {/* Personnel Selector */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowPersonnelDropdown(!showPersonnelDropdown)}
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100 text-left flex items-center justify-between"
                  >
                    <span className="text-gray-500 dark:text-gray-400">
                      {selectedTeamMembers.length > 0 
                        ? `${selectedTeamMembers.length} member(s) selected`
                        : 'Select team members...'
                      }
                    </span>
                    <div className={`transform transition-transform duration-200 ${showPersonnelDropdown ? 'rotate-180' : ''}`}>
                      ▼
                    </div>
                  </button>
                  
                  {/* Personnel Dropdown */}
                  {showPersonnelDropdown && (
                    <div className="absolute z-10 w-full mt-1 morphism rounded-xl shadow-2xl max-h-64 overflow-y-auto">
                      <div className="p-2">
                        {mockPersonnel.map(person => (
                          <div
                            key={person.id}
                            onClick={() => handleTeamMemberToggle(person.id)}
                            className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                              selectedTeamMembers.includes(person.id)
                                ? 'text-white shadow-lg'
                                : 'hover:bg-white/20 dark:hover:bg-white/10'
                            }`}
                            style={selectedTeamMembers.includes(person.id) ? {
                              background: currentTheme.gradients.primary
                            } : {}}
                          >
                            <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                              selectedTeamMembers.includes(person.id)
                                ? 'border-white bg-white'
                                : 'border-gray-400 dark:border-gray-500'
                            }`}>
                              {selectedTeamMembers.includes(person.id) && (
                                <CheckCircle className="h-3 w-3 text-blue-600" />
                              )}
                            </div>
                            <div 
                              className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
                              style={{ background: currentTheme.gradients.secondary }}
                            >
                              <User className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex-1">
                              <p className={`font-medium text-sm ${
                                selectedTeamMembers.includes(person.id)
                                  ? 'text-white'
                                  : 'text-gray-900 dark:text-gray-100'
                              }`}>
                                {person.name}
                              </p>
                              <p className={`text-xs ${
                                selectedTeamMembers.includes(person.id)
                                  ? 'text-white/80'
                                  : 'text-gray-600 dark:text-gray-400'
                              }`}>
                                {person.role}
                              </p>
                            </div>
                            <div className="text-right">
                              <div className="flex flex-wrap gap-1 justify-end max-w-32">
                                {person.certifications.slice(0, 2).map((cert, index) => (
                                  <span key={index} className={`text-xs px-1 py-0.5 rounded ${
                                    selectedTeamMembers.includes(person.id)
                                      ? 'bg-white/20 text-white'
                                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                                  }`}>
                                    {cert}
                                  </span>
                                ))}
                                {person.certifications.length > 2 && (
                                  <span className={`text-xs px-1 py-0.5 rounded ${
                                    selectedTeamMembers.includes(person.id)
                                      ? 'bg-white/20 text-white'
                                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                                  }`}>
                                    +{person.certifications.length - 2}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Operation Notes
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Special requirements, pre-reduction needed, client inspection required, etc."
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  onClick={() => {
                    setShowScheduleModal(false);
                    setSelectedTeamMembers([]);
                    setShowPersonnelDropdown(false);
                  }}
                  className="px-6 py-2 glass rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: currentTheme.gradients.button }}
                >
                  Schedule Operation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
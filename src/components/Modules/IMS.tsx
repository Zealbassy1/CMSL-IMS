import React, { useState } from 'react';
import { 
  Shield, 
  Plus, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  FileText,
  Users,
  Filter,
  Eye,
  Edit,
  Download
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import type { JSA, PTW } from '../../types';

// Mock pending approvals data
const mockPendingApprovals = [
  {
    id: '1',
    type: 'JSA',
    title: 'JSA-2024-003 - Reactor Safety Assessment',
    description: 'Complete safety assessment for reactor R-101 catalyst replacement',
    submittedBy: 'John Smith',
    submittedDate: '2024-02-22',
    priority: 'urgent',
    projectName: 'Shell Energy - Reactor Catalyst Replacement'
  },
  {
    id: '2',
    type: 'PTW',
    title: 'PTW-2024-008 - Confined Space Entry',
    description: 'Permit for confined space entry in hydrotreater unit',
    submittedBy: 'Sarah Davis',
    submittedDate: '2024-02-21',
    priority: 'high',
    projectName: 'ExxonMobil - Hydrotreater Optimization'
  }
];

const mockJSAs: JSA[] = [
  {
    id: '1',
    projectId: '1',
    title: 'Reactor Catalyst Replacement Safety Analysis',
    jobDescription: 'Safe removal and replacement of catalyst in reactor R-101',
    hazards: [
      {
        id: '1',
        description: 'Exposure to toxic gases',
        riskLevel: 'high',
        controlMeasures: ['Gas monitoring', 'PPE - full face respirator', 'Emergency response plan']
      },
      {
        id: '2',
        description: 'Fall from height',
        riskLevel: 'medium',
        controlMeasures: ['Harness and safety lines', 'Guard rails', 'Safety training']
      }
    ],
    controlMeasures: ['Continuous gas monitoring', 'Emergency shutdown systems', 'Trained personnel only'],
    status: 'approved',
    createdBy: 'safety-officer-1',
    approvedBy: 'manager-1',
    createdAt: '2024-02-15T09:00:00Z',
    approvedAt: '2024-02-16T14:30:00Z'
  },
  {
    id: '2',
    projectId: '2',
    title: 'Hydrotreater Unit Access for Inspection',
    jobDescription: 'Safe entry into hydrotreater unit for catalyst inspection',
    hazards: [
      {
        id: '3',
        description: 'Confined space entry',
        riskLevel: 'high',
        controlMeasures: ['Atmospheric testing', 'Continuous ventilation', 'Attendant required']
      }
    ],
    controlMeasures: ['Permit required confined space entry', 'Emergency rescue plan', 'Communication system'],
    status: 'submitted',
    createdBy: 'safety-officer-2',
    createdAt: '2024-02-18T11:00:00Z'
  }
];

const mockPTWs: PTW[] = [
  {
    id: '1',
    jsaId: '1',
    projectId: '1',
    workDescription: 'Reactor catalyst replacement work',
    location: 'Reactor R-101, Level 3',
    startDateTime: '2024-02-20T08:00:00Z',
    endDateTime: '2024-02-22T17:00:00Z',
    status: 'active',
    issuedBy: 'pm-1',
    approvedBy: 'safety-manager-1',
    requirements: ['Gas testing complete', 'Emergency response team on standby', 'All personnel certified'],
    createdAt: '2024-02-17T10:00:00Z'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'approved': return 'bg-green-100 text-green-800';
    case 'submitted': return 'bg-yellow-100 text-yellow-800';
    case 'draft': return 'bg-gray-100 text-gray-800';
    case 'rejected': return 'bg-red-100 text-red-800';
    case 'active': return 'bg-blue-100 text-blue-800';
    case 'completed': return 'bg-green-100 text-green-800';
    case 'cancelled': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getRiskColor = (risk: string) => {
  switch (risk) {
    case 'critical': return 'bg-red-500 text-white';
    case 'high': return 'bg-orange-500 text-white';
    case 'medium': return 'bg-yellow-500 text-white';
    case 'low': return 'bg-green-500 text-white';
    default: return 'bg-gray-500 text-white';
  }
};

export function IMS() {
  const { currentTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'approvals' | 'jsa' | 'ptw' | 'incidents'>('approvals');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateJSA, setShowCreateJSA] = React.useState(false);
  const [showCreatePTW, setShowCreatePTW] = React.useState(false);
  const [showApprovalModal, setShowApprovalModal] = React.useState(false);
  const [selectedApproval, setSelectedApproval] = React.useState<any>(null);

  const pendingApprovals = mockJSAs.filter(jsa => jsa.status === 'submitted').length;
  const activePTWs = mockPTWs.filter(ptw => ptw.status === 'active').length;

  const handleApprove = (approvalId: string, decision: 'approve' | 'reject', notes: string) => {
    // Handle approval logic here
    console.log(`${decision} approval ${approvalId} with notes: ${notes}`);
    setShowApprovalModal(false);
    setSelectedApproval(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Integrated Management System</h1>
          <p className="text-gray-600 dark:text-gray-400">Safety, quality, and compliance management</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowCreateJSA(true)}
            className="text-white px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            style={{ background: currentTheme.gradients.button }}
          >
            <Plus className="h-4 w-4" />
            <span>New JSA</span>
          </button>
          <button 
            onClick={() => setShowCreatePTW(true)}
            className="text-white px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            style={{ background: currentTheme.gradients.secondary }}
          >
            <Plus className="h-4 w-4" />
            <span>New PTW</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Approvals</p>
              <p className="text-2xl font-bold text-orange-600">{pendingApprovals}</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active PTWs</p>
              <p className="text-2xl font-bold text-blue-600">{activePTWs}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Shield className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Safety Incidents</p>
              <p className="text-2xl font-bold text-green-600">0</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Compliance Score</p>
              <p className="text-2xl font-bold text-green-600">98%</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Shield className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('approvals')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'approvals'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Pending Approvals
              {mockPendingApprovals.length > 0 && (
                <span className="ml-2 bg-red-100 text-red-600 text-xs rounded-full px-2 py-1 animate-pulse">
                  {mockPendingApprovals.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('jsa')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'jsa'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Job Safety Analysis
              {pendingApprovals > 0 && (
                <span className="ml-2 bg-orange-100 text-orange-600 text-xs rounded-full px-2 py-1">
                  {pendingApprovals}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('ptw')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'ptw'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Permit to Work
              {activePTWs > 0 && (
                <span className="ml-2 bg-blue-100 text-blue-600 text-xs rounded-full px-2 py-1">
                  {activePTWs}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('incidents')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'incidents'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Incident Reports
            </button>
          </nav>
        </div>

        {/* Search Bar */}
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder={`Search ${activeTab === 'jsa' ? 'JSAs' : activeTab === 'ptw' ? 'PTWs' : 'incidents'}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'approvals' && (
            <div className="space-y-4">
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6">
                <div className="flex items-center">
                  <AlertTriangle className="h-5 w-5 text-orange-600 mr-2" />
                  <h3 className="text-lg font-semibold text-orange-800">Action Required</h3>
                </div>
                <p className="text-orange-700 mt-1">You have {mockPendingApprovals.length} items requiring your approval as Safety Officer.</p>
              </div>
              
              {mockPendingApprovals.map((approval) => (
                <div key={approval.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-sm transition-shadow bg-white">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{approval.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          approval.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                          approval.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {approval.priority}
                        </span>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                          {approval.type}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{approval.description}</p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Project:</span> {approval.projectName}
                        </div>
                        <div>
                          <span className="font-medium">Submitted by:</span> {approval.submittedBy}
                        </div>
                        <div>
                          <span className="font-medium">Date:</span> {new Date(approval.submittedDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => {
                        setSelectedApproval(approval);
                        setShowApprovalModal(true);
                      }}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                    >
                      <CheckCircle className="h-4 w-4" />
                      <span>Review & Approve</span>
                    </button>
                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                      <Eye className="h-4 w-4" />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {activeTab === 'jsa' && (
            <div className="space-y-4">
              {mockJSAs.map((jsa) => (
                <div key={jsa.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-sm transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{jsa.title}</h3>
                      <p className="text-gray-600 mb-3">{jsa.jobDescription}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Created: {new Date(jsa.createdAt).toLocaleDateString()}</span>
                        {jsa.approvedAt && (
                          <span>Approved: {new Date(jsa.approvedAt).toLocaleDateString()}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(jsa.status)}`}>
                        {jsa.status}
                      </span>
                      <div className="flex space-x-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Hazards */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Identified Hazards:</h4>
                    <div className="space-y-2">
                      {jsa.hazards.map((hazard) => (
                        <div key={hazard.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getRiskColor(hazard.riskLevel)}`}>
                            {hazard.riskLevel}
                          </span>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 mb-1">{hazard.description}</p>
                            <div className="flex flex-wrap gap-1">
                              {hazard.controlMeasures.map((measure, index) => (
                                <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                                  {measure}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'ptw' && (
            <div className="space-y-4">
              {mockPTWs.map((ptw) => (
                <div key={ptw.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-sm transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{ptw.workDescription}</h3>
                      <p className="text-gray-600 mb-2">Location: {ptw.location}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Start: {new Date(ptw.startDateTime).toLocaleString()}</span>
                        <span>End: {new Date(ptw.endDateTime).toLocaleString()}</span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(ptw.status)}`}>
                      {ptw.status}
                    </span>
                  </div>

                  {/* Requirements */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Requirements:</h4>
                    <div className="flex flex-wrap gap-2">
                      {ptw.requirements.map((req, index) => (
                        <span key={index} className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full flex items-center">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'incidents' && (
            <div className="text-center py-12">
              <Shield className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Safety Incidents</h3>
              <p className="text-gray-600">Excellent safety record! No incidents reported this period.</p>
            </div>
          )}
        </div>
      </div>

      {/* Create JSA Modal */}
      {showCreateJSA && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Create Job Safety Analysis</h2>
            <form 
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                setShowCreateJSA(false);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    JSA Title
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter JSA title"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Project
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Project</option>
                    <option value="1">Reactor Catalyst Replacement</option>
                    <option value="2">Hydrotreater Optimization</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Job Description
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Detailed description of the job..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Hazard Identification
                </label>
                <div className="space-y-4">
                  <div className="glass rounded-xl p-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                          Hazard Description
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 glass rounded-lg focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                          placeholder="Describe the hazard"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                          Risk Level
                        </label>
                        <select className="w-full px-3 py-2 glass rounded-lg focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100">
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                          <option value="critical">Critical</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                          Control Measures
                        </label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 glass rounded-lg focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                          placeholder="Control measures (comma-separated)"
                        />
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="text-blue-600 dark:text-blue-400 text-sm hover:underline"
                  >
                    + Add Another Hazard
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  General Control Measures
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Overall control measures for the job..."
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateJSA(false)}
                  className="px-6 py-2 glass rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: currentTheme.gradients.button }}
                >
                  Create JSA
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create PTW Modal */}
      {showCreatePTW && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Create Permit to Work</h2>
            <form 
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setShowCreatePTW(false);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Work Description
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Description of work to be performed"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Related JSA
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select JSA</option>
                    <option value="1">Reactor Catalyst Replacement Safety Analysis</option>
                    <option value="2">Hydrotreater Unit Access for Inspection</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Work Location
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Specific work location"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Project
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Project</option>
                    <option value="1">Reactor Catalyst Replacement</option>
                    <option value="2">Hydrotreater Optimization</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Start Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    End Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Work Requirements (comma-separated)
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Gas testing complete, Emergency response team on standby, All personnel certified"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreatePTW(false)}
                  className="px-6 py-2 glass rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: currentTheme.gradients.button }}
                >
                  Create PTW
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Approval Modal */}
      {showApprovalModal && selectedApproval && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Review {selectedApproval.type}: {selectedApproval.title}
            </h2>
            
            <div className="space-y-4 mb-6">
              <div className="glass rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Description</h3>
                <p className="text-gray-700 dark:text-gray-300">{selectedApproval.description}</p>
              </div>
              
              <div className="glass rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Project Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Project:</span> {selectedApproval.projectName}
                  </div>
                  <div>
                    <span className="font-medium">Submitted by:</span> {selectedApproval.submittedBy}
                  </div>
                  <div>
                    <span className="font-medium">Priority:</span> 
                    <span className={`ml-2 px-2 py-1 rounded text-xs ${
                      selectedApproval.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                      selectedApproval.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {selectedApproval.priority}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium">Date:</span> {new Date(selectedApproval.submittedDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
            
            <form 
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target as HTMLFormElement);
                const decision = formData.get('decision') as string;
                const notes = formData.get('notes') as string;
                handleApprove(selectedApproval.id, decision as 'approve' | 'reject', notes);
              }}
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Decision
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="decision"
                      value="approve"
                      className="mr-2"
                      required
                    />
                    <span className="text-green-600 font-medium">Approve</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="decision"
                      value="reject"
                      className="mr-2"
                      required
                    />
                    <span className="text-red-600 font-medium">Reject</span>
                  </label>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Approval Notes
                </label>
                <textarea
                  name="notes"
                  rows={4}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Enter your approval notes, conditions, or reasons for rejection..."
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowApprovalModal(false);
                    setSelectedApproval(null);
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
                  Submit Decision
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
import React, { useState } from 'react';
import { 
  Shield, 
  Plus, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  FileText,
  TrendingUp,
  Filter,
  Eye,
  Edit,
  Download,
  X
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import type { QualityCheck, NonConformity } from '../../types';

const mockQualityChecks: QualityCheck[] = [
  {
    id: '1',
    projectId: '1',
    taskId: '1',
    checklistId: 'checklist-1',
    performedBy: 'John Smith',
    date: '2024-02-20',
    status: 'pass',
    notes: 'All safety parameters within acceptable limits',
    attachments: ['safety-report.pdf']
  },
  {
    id: '2',
    projectId: '1',
    taskId: '2',
    checklistId: 'checklist-2',
    performedBy: 'Sarah Davis',
    date: '2024-02-21',
    status: 'fail',
    notes: 'Equipment calibration out of tolerance',
    attachments: ['calibration-report.pdf']
  }
];

const mockNonConformities: NonConformity[] = [
  {
    id: '1',
    projectId: '1',
    title: 'Equipment Calibration Issue',
    description: 'Pressure gauge reading 5% higher than reference standard',
    severity: 'major',
    category: 'quality',
    raisedBy: 'Sarah Davis',
    assignedTo: 'Mike Johnson',
    status: 'investigating',
    dueDate: '2024-02-28',
    correctiveActions: ['Recalibrate equipment', 'Verify reference standards'],
    createdAt: '2024-02-21T10:00:00Z'
  },
  {
    id: '2',
    projectId: '2',
    title: 'Documentation Missing',
    description: 'Material certificates not provided by supplier',
    severity: 'minor',
    category: 'procedural',
    raisedBy: 'Tom Wilson',
    assignedTo: 'Emily Davis',
    status: 'open',
    dueDate: '2024-02-25',
    correctiveActions: ['Contact supplier for certificates'],
    createdAt: '2024-02-20T14:30:00Z'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pass': return 'bg-green-100 text-green-800';
    case 'fail': return 'bg-red-100 text-red-800';
    case 'conditional': return 'bg-yellow-100 text-yellow-800';
    case 'open': return 'bg-red-100 text-red-800';
    case 'investigating': return 'bg-yellow-100 text-yellow-800';
    case 'resolved': return 'bg-blue-100 text-blue-800';
    case 'closed': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'critical': return 'text-red-600';
    case 'major': return 'text-orange-600';
    case 'minor': return 'text-yellow-600';
    default: return 'text-gray-600';
  }
};

export function QualityControl() {
  const { currentTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'checks' | 'nonconformities' | 'analytics'>('checks');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateCheckModal, setShowCreateCheckModal] = useState(false);
  const [showCreateNCRModal, setShowCreateNCRModal] = useState(false);

  const filteredChecks = mockQualityChecks.filter(check =>
    check.performedBy.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredNonConformities = mockNonConformities.filter(nc =>
    nc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    nc.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Quality Control</h1>
          <p className="text-gray-600 dark:text-gray-400">Quality assurance and non-conformity management</p>
        </div>
        <button 
          onClick={() => setShowCreateCheckModal(true)}
          className="text-white px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          style={{ background: currentTheme.gradients.button }}
        >
          <Plus className="h-4 w-4" />
          <span>New Check</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Quality Checks</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{mockQualityChecks.length}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.gradients.primary }}
            >
              <Shield className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pass Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {Math.round((mockQualityChecks.filter(c => c.status === 'pass').length / mockQualityChecks.length) * 100)}%
              </p>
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
              <p className="text-sm text-gray-600 dark:text-gray-400">Open NCRs</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {mockNonConformities.filter(nc => nc.status === 'open').length}
              </p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.warning }}
            >
              <AlertTriangle className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Compliance Score</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">96%</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.gradients.secondary }}
            >
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="morphism rounded-2xl shadow-xl">
        <div className="border-b border-white/20 dark:border-gray-700/50">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('checks')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'checks'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'checks' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Quality Checks
            </button>
            <button
              onClick={() => setActiveTab('nonconformities')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'nonconformities'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'nonconformities' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Non-Conformities
              {mockNonConformities.filter(nc => nc.status === 'open').length > 0 && (
                <span 
                  className="ml-2 text-white text-xs rounded-full px-2 py-1"
                  style={{ background: currentTheme.colors.error }}
                >
                  {mockNonConformities.filter(nc => nc.status === 'open').length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'analytics'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'analytics' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Analytics
            </button>
          </nav>
        </div>

        {/* Search Bar */}
        <div className="p-6 border-b border-white/20 dark:border-gray-700/50">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400" />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'checks' && (
            <div className="space-y-4">
              {filteredChecks.map((check) => (
                <div key={check.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Quality Check #{check.id}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(check.status)}`}>
                          {check.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div>
                          <span className="font-medium">Performed by:</span> {check.performedBy}
                        </div>
                        <div>
                          <span className="font-medium">Date:</span> {new Date(check.date).toLocaleDateString()}
                        </div>
                        <div>
                          <span className="font-medium">Checklist:</span> {check.checklistId}
                        </div>
                      </div>
                      {check.notes && (
                        <p className="text-gray-700 dark:text-gray-300 mt-3">{check.notes}</p>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'nonconformities' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Non-Conformity Reports</h3>
                <button 
                  onClick={() => setShowCreateNCRModal(true)}
                  className="text-white px-4 py-2 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  style={{ background: currentTheme.gradients.secondary }}
                >
                  <Plus className="h-4 w-4" />
                  <span>New NCR</span>
                </button>
              </div>
              <div className="space-y-4">
              {filteredNonConformities.map((nc) => (
                <div key={nc.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{nc.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(nc.status)}`}>
                          {nc.status}
                        </span>
                        <span className={`text-sm font-medium ${getSeverityColor(nc.severity)}`}>
                          {nc.severity}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-3">{nc.description}</p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div>
                          <span className="font-medium">Raised by:</span> {nc.raisedBy}
                        </div>
                        <div>
                          <span className="font-medium">Assigned to:</span> {nc.assignedTo}
                        </div>
                        <div>
                          <span className="font-medium">Due:</span> {new Date(nc.dueDate).toLocaleDateString()}
                        </div>
                      </div>
                      {nc.correctiveActions.length > 0 && (
                        <div className="mt-3">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Corrective Actions:</span>
                          <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {nc.correctiveActions.map((action, index) => (
                              <li key={index}>{action}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="text-center py-12">
              <TrendingUp className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Quality Analytics</h3>
              <p className="text-gray-600 dark:text-gray-400">Comprehensive quality metrics and trend analysis coming soon.</p>
            </div>
          )}
        </div>
      </div>

      {/* Create Quality Check Modal */}
      {showCreateCheckModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Create Quality Check</h2>
            <form 
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setShowCreateCheckModal(false);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    Task
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Task</option>
                    <option value="1">Equipment Inspection</option>
                    <option value="2">Safety Assessment</option>
                    <option value="3">Material Testing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Checklist Type
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Checklist</option>
                    <option value="safety">Safety Checklist</option>
                    <option value="quality">Quality Checklist</option>
                    <option value="equipment">Equipment Checklist</option>
                    <option value="environmental">Environmental Checklist</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Performed By
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter inspector name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Inspection Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Status
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    defaultValue="pass"
                    required
                  >
                    <option value="pass">Pass</option>
                    <option value="fail">Fail</option>
                    <option value="conditional">Conditional</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Inspection Notes
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Detailed notes about the quality check, findings, and recommendations..."
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Attachments
                </label>
                <input
                  type="file"
                  multiple
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Upload inspection reports, photos, or supporting documents
                </p>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateCheckModal(false)}
                  className="px-6 py-2 glass rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: currentTheme.gradients.button }}
                >
                  Create Quality Check
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Non-Conformity Modal */}
      {showCreateNCRModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Create Non-Conformity Report</h2>
            <form 
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setShowCreateNCRModal(false);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Brief title of the non-conformity"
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
                    Severity
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Severity</option>
                    <option value="minor">Minor</option>
                    <option value="major">Major</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Category
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="quality">Quality</option>
                    <option value="safety">Safety</option>
                    <option value="procedural">Procedural</option>
                    <option value="environmental">Environmental</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Assigned To
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Person responsible for resolution"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Due Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Detailed description of the non-conformity..."
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Corrective Actions (one per line)
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="List the corrective actions to be taken..."
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateNCRModal(false)}
                  className="px-6 py-2 glass rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: currentTheme.gradients.button }}
                >
                  Create NCR
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
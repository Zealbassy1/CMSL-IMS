import React, { useState } from 'react';
import { 
  CheckSquare, 
  Users, 
  Wrench, 
  Shield, 
  Plus,
  Search,
  Clock,
  AlertTriangle,
  CheckCircle,
  User,
  Calendar,
  FileText,
  Award
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface ChecklistItem {
  id: string;
  title: string;
  category: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  assignedTo: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  description: string;
}

const mockChecklistItems: ChecklistItem[] = [
  {
    id: '1',
    title: 'Personnel Safety Training Verification',
    category: 'personnel',
    status: 'completed',
    assignedTo: 'Mike Johnson',
    dueDate: '2024-02-25',
    priority: 'critical',
    description: 'Verify all team members have completed required safety training'
  },
  {
    id: '2',
    title: 'Equipment Calibration Check',
    category: 'equipment',
    status: 'in_progress',
    assignedTo: 'Sarah Davis',
    dueDate: '2024-02-26',
    priority: 'high',
    description: 'Calibrate all measurement and testing equipment'
  },
  {
    id: '3',
    title: 'PPE Inspection and Verification',
    category: 'safety',
    status: 'pending',
    assignedTo: 'John Smith',
    dueDate: '2024-02-27',
    priority: 'critical',
    description: 'Inspect and verify all personal protective equipment'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed': return 'bg-green-100 text-green-800';
    case 'in_progress': return 'bg-blue-100 text-blue-800';
    case 'pending': return 'bg-yellow-100 text-yellow-800';
    case 'failed': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'critical': return 'text-red-600';
    case 'high': return 'text-orange-600';
    case 'medium': return 'text-yellow-600';
    case 'low': return 'text-green-600';
    default: return 'text-gray-600';
  }
};

export function PreMobilization() {
  const { currentTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'checklist' | 'personnel' | 'equipment' | 'safety'>('checklist');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredItems = mockChecklistItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const completedItems = mockChecklistItems.filter(item => item.status === 'completed').length;
  const pendingItems = mockChecklistItems.filter(item => item.status === 'pending').length;
  const inProgressItems = mockChecklistItems.filter(item => item.status === 'in_progress').length;
  const completionRate = Math.round((completedItems / mockChecklistItems.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Pre-Mobilization</h1>
          <p className="text-gray-600 dark:text-gray-400">Ensure readiness before project deployment</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="text-white px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          style={{ background: currentTheme.gradients.button }}
        >
          <Plus className="h-4 w-4" />
          <span>Add Checklist Item</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completion Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{completionRate}%</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.gradients.primary }}
            >
              <CheckCircle className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{completedItems}</p>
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
              <p className="text-sm text-gray-600 dark:text-gray-400">In Progress</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{inProgressItems}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.primary }}
            >
              <Clock className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{pendingItems}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.warning }}
            >
              <AlertTriangle className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="morphism rounded-2xl shadow-xl">
        <div className="border-b border-white/20 dark:border-gray-700/50">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('checklist')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'checklist'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'checklist' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Checklist
            </button>
            <button
              onClick={() => setActiveTab('personnel')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'personnel'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'personnel' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Personnel Verification
            </button>
            <button
              onClick={() => setActiveTab('equipment')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'equipment'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'equipment' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Equipment Readiness
            </button>
            <button
              onClick={() => setActiveTab('safety')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'safety'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'safety' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Safety Compliance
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
                  placeholder="Search checklist items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                />
              </div>
            </div>
            <div className="flex space-x-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
              >
                <option value="all">All Categories</option>
                <option value="personnel">Personnel</option>
                <option value="equipment">Equipment</option>
                <option value="safety">Safety</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'checklist' && (
            <div className="space-y-4">
              {filteredItems.map((item) => (
                <div key={item.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{item.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(item.status)}`}>
                          {item.status.replace('_', ' ')}
                        </span>
                        <span className={`text-sm font-medium ${getPriorityColor(item.priority)}`}>
                          {item.priority}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-3">{item.description}</p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4" />
                          <span>Assigned to: {item.assignedTo}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>Due: {new Date(item.dueDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4" />
                          <span>Category: {item.category}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'personnel' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <Users className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.primary }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Certification Verification</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Confirm all required certifications are current and valid</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">NEBOSH Certificates</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">CompEx Certifications</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">H2S Training Records</span>
                  </div>
                </div>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <Award className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.secondary }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Training Records</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Verify completion of required training programs</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Safety Orientation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Equipment Operation</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Emergency Response</span>
                  </div>
                </div>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <FileText className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.accent }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Medical Clearance</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Ensure all personnel have valid medical clearances</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Physical Fitness</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Drug Testing</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Vision/Hearing Tests</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'equipment' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <Wrench className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.primary }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Pre-use Inspections</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Complete pre-use inspections for all equipment</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Cleaning Equipment</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Loading Systems</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Safety Systems</span>
                  </div>
                </div>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <CheckSquare className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.secondary }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Tool Accountability</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Verify all tools are accounted for and in good condition</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Hand Tools</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Power Tools</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Measuring Instruments</span>
                  </div>
                </div>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <Calendar className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.accent }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Calibration Status</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Ensure all instruments are properly calibrated</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Pressure Gauges</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Temperature Sensors</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Flow Meters</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'safety' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <Shield className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.primary }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">PPE Verification</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Inspect and verify all personal protective equipment</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Hard Hats</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Safety Glasses</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Respirators</span>
                  </div>
                </div>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <AlertTriangle className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.warning }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Safety Checks</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Complete all required safety verification checks</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Emergency Procedures</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Evacuation Routes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Communication Systems</span>
                  </div>
                </div>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <FileText className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.accent }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Documentation</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Ensure all safety documentation is complete</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">JSA Forms</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">PTW Documents</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Risk Assessments</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {filteredItems.length === 0 && activeTab === 'checklist' && (
            <div className="text-center py-12">
              <CheckSquare className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-lg">No checklist items found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Create Checklist Item Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Add Checklist Item</h2>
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
                    Title
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter checklist item title"
                    required
                  />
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
                    <option value="personnel">Personnel</option>
                    <option value="equipment">Equipment</option>
                    <option value="safety">Safety</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Priority
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    defaultValue="medium"
                    required
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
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
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Assigned To
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter assignee name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Status
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    defaultValue="pending"
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="failed">Failed</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Detailed description of the checklist item..."
                  required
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
                  Add Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
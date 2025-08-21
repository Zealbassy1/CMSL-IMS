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
  Download,
  X,
  Activity,
  TrendingUp,
  Calendar,
  User,
  Thermometer,
  Wind,
  Droplets,
  Zap,
  Heart,
  HardHat,
  Clipboard,
  BookOpen
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import type { JSA, PTW } from '../../types';

// Mock data for HSE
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

interface EnvironmentalMonitoring {
  id: string;
  parameter: string;
  value: number;
  unit: string;
  limit: number;
  status: 'normal' | 'warning' | 'critical';
  location: string;
  timestamp: string;
}

interface SafetyIncident {
  id: string;
  title: string;
  description: string;
  severity: 'minor' | 'major' | 'critical';
  category: 'injury' | 'near_miss' | 'property_damage' | 'environmental';
  location: string;
  reportedBy: string;
  dateOccurred: string;
  status: 'investigating' | 'closed' | 'pending';
  correctiveActions: string[];
}

interface SafetyTraining {
  id: string;
  title: string;
  description: string;
  type: 'mandatory' | 'refresher' | 'specialized';
  duration: number; // hours
  validityPeriod: number; // months
  instructor: string;
  maxParticipants: number;
  scheduledDate: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  participants: string[];
}

const mockEnvironmentalData: EnvironmentalMonitoring[] = [
  {
    id: '1',
    parameter: 'Air Quality (PM2.5)',
    value: 15,
    unit: 'μg/m³',
    limit: 25,
    status: 'normal',
    location: 'Main Plant Area',
    timestamp: '2024-02-22T10:30:00Z'
  },
  {
    id: '2',
    parameter: 'Noise Level',
    value: 88,
    unit: 'dB',
    limit: 85,
    status: 'warning',
    location: 'Compressor Station',
    timestamp: '2024-02-22T10:25:00Z'
  },
  {
    id: '3',
    parameter: 'Water pH',
    value: 7.2,
    unit: 'pH',
    limit: 8.5,
    status: 'normal',
    location: 'Discharge Point A',
    timestamp: '2024-02-22T10:20:00Z'
  }
];

const mockIncidents: SafetyIncident[] = [
  {
    id: '1',
    title: 'Minor Cut During Equipment Maintenance',
    description: 'Technician sustained minor cut on hand while replacing valve gasket',
    severity: 'minor',
    category: 'injury',
    location: 'Pump Station B',
    reportedBy: 'John Smith',
    dateOccurred: '2024-02-20T14:30:00Z',
    status: 'closed',
    correctiveActions: ['Reviewed proper tool usage', 'Enhanced PPE requirements', 'Additional safety briefing']
  },
  {
    id: '2',
    title: 'Near Miss - Dropped Tool',
    description: 'Wrench dropped from height during scaffold work, no injury occurred',
    severity: 'major',
    category: 'near_miss',
    location: 'Reactor R-101',
    reportedBy: 'Sarah Davis',
    dateOccurred: '2024-02-21T09:15:00Z',
    status: 'investigating',
    correctiveActions: ['Tool tethering system implementation', 'Work area isolation review']
  }
];

const mockTraining: SafetyTraining[] = [
  {
    id: '1',
    title: 'H2S Safety Awareness',
    description: 'Comprehensive training on hydrogen sulfide hazards and safety procedures',
    type: 'mandatory',
    duration: 8,
    validityPeriod: 12,
    instructor: 'Mike Johnson',
    maxParticipants: 15,
    scheduledDate: '2024-02-25T08:00:00Z',
    status: 'scheduled',
    participants: ['John Smith', 'Sarah Davis', 'Tom Wilson']
  },
  {
    id: '2',
    title: 'Confined Space Entry Refresher',
    description: 'Annual refresher training for confined space entry procedures',
    type: 'refresher',
    duration: 4,
    validityPeriod: 12,
    instructor: 'Emily Roberts',
    maxParticipants: 12,
    scheduledDate: '2024-02-28T13:00:00Z',
    status: 'scheduled',
    participants: ['David Brown', 'Lisa Thompson']
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'approved': case 'active': case 'normal': case 'completed': case 'closed':
      return 'bg-green-100 text-green-800';
    case 'submitted': case 'warning': case 'scheduled': case 'investigating':
      return 'bg-yellow-100 text-yellow-800';
    case 'draft': case 'pending':
      return 'bg-gray-100 text-gray-800';
    case 'rejected': case 'critical': case 'cancelled':
      return 'bg-red-100 text-red-800';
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

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'critical': return 'text-red-600';
    case 'major': return 'text-orange-600';
    case 'minor': return 'text-yellow-600';
    default: return 'text-gray-600';
  }
};

export function HSE() {
  const { currentTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'ims' | 'incidents' | 'environmental' | 'training' | 'emergency'>('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateJSA, setShowCreateJSA] = useState(false);
  const [showCreatePTW, setShowCreatePTW] = useState(false);
  const [showCreateIncident, setShowCreateIncident] = useState(false);
  const [showCreateTraining, setShowCreateTraining] = useState(false);

  const pendingApprovals = mockJSAs.filter(jsa => jsa.status === 'submitted').length;
  const activePTWs = mockPTWs.filter(ptw => ptw.status === 'active').length;
  const openIncidents = mockIncidents.filter(inc => inc.status !== 'closed').length;
  const criticalEnvironmental = mockEnvironmentalData.filter(env => env.status === 'critical').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">HSE Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Health, Safety & Environmental management system</p>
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
          <button 
            onClick={() => setShowCreateIncident(true)}
            className="text-white px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            style={{ background: currentTheme.gradients.secondary }}
          >
            <Plus className="h-4 w-4" />
            <span>Report Incident</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Safety Score</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">98%</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.success }}
            >
              <Shield className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pending JSAs</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{pendingApprovals}</p>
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
              <p className="text-sm text-gray-600 dark:text-gray-400">Active PTWs</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{activePTWs}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.primary }}
            >
              <FileText className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Open Incidents</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{openIncidents}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: openIncidents > 0 ? currentTheme.colors.error : currentTheme.colors.success }}
            >
              <AlertTriangle className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Environmental</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {criticalEnvironmental > 0 ? 'Alert' : 'Normal'}
              </p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: criticalEnvironmental > 0 ? currentTheme.colors.error : currentTheme.colors.success }}
            >
              <Wind className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Training Due</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">3</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.info }}
            >
              <BookOpen className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="morphism rounded-2xl shadow-xl">
        <div className="border-b border-white/20 dark:border-gray-700/50">
          <nav className="flex space-x-8 px-6 overflow-x-auto">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'dashboard'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'dashboard' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              HSE Dashboard
            </button>
            <button
              onClick={() => setActiveTab('ims')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'ims'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'ims' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              IMS (JSA & PTW)
              {pendingApprovals > 0 && (
                <span 
                  className="ml-2 text-white text-xs rounded-full px-2 py-1 animate-pulse"
                  style={{ background: currentTheme.colors.warning }}
                >
                  {pendingApprovals}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('incidents')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'incidents'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'incidents' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Incident Management
              {openIncidents > 0 && (
                <span 
                  className="ml-2 text-white text-xs rounded-full px-2 py-1"
                  style={{ background: currentTheme.colors.error }}
                >
                  {openIncidents}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('environmental')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'environmental'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'environmental' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Environmental Monitoring
            </button>
            <button
              onClick={() => setActiveTab('training')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'training'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'training' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Safety Training
            </button>
            <button
              onClick={() => setActiveTab('emergency')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'emergency'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'emergency' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Emergency Response
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* HSE Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <HardHat className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.primary }} />
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Safety Performance</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">Track safety metrics and KPIs</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Days without incident:</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">45</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Safety training completion:</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">92%</span>
                    </div>
                  </div>
                </div>
                <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <Wind className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.success }} />
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Environmental Status</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">Real-time environmental monitoring</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Air quality:</span>
                      <span className="font-medium text-green-600">Good</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Water discharge:</span>
                      <span className="font-medium text-green-600">Within limits</span>
                    </div>
                  </div>
                </div>
                <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <Heart className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.error }} />
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Health Monitoring</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">Occupational health tracking</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Medical exams due:</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">2</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Health incidents:</span>
                      <span className="font-medium text-green-600">0</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Recent HSE Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-3 hover:bg-white/20 dark:hover:bg-white/10 rounded-xl transition-all duration-300">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-2" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">JSA approved for Reactor Catalyst Replacement</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 hover:bg-white/20 dark:hover:bg-white/10 rounded-xl transition-all duration-300">
                    <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Environmental monitoring alert - Noise level exceeded</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">4 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 hover:bg-white/20 dark:hover:bg-white/10 rounded-xl transition-all duration-300">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Safety training scheduled for H2S awareness</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">6 hours ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ims' && (
            <div className="space-y-6">
              {/* IMS Sub-tabs */}
              <div className="flex space-x-4 border-b border-white/20 dark:border-gray-700/50">
                <button className="pb-2 px-1 border-b-2 border-blue-500 text-blue-600 font-medium text-sm">
                  Job Safety Analysis
                </button>
                <button className="pb-2 px-1 text-gray-500 dark:text-gray-400 font-medium text-sm hover:text-gray-700 dark:hover:text-gray-300">
                  Permit to Work
                </button>
              </div>

              {/* JSA Content */}
              <div className="space-y-4">
                {mockJSAs.map((jsa) => (
                  <div key={jsa.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{jsa.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-3">{jsa.jobDescription}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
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

                    {/* Hazards */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">Identified Hazards:</h4>
                      <div className="space-y-2">
                        {jsa.hazards.map((hazard) => (
                          <div key={hazard.id} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${getRiskColor(hazard.riskLevel)}`}>
                              {hazard.riskLevel}
                            </span>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">{hazard.description}</p>
                              <div className="flex flex-wrap gap-1">
                                {hazard.controlMeasures.map((measure, index) => (
                                  <span key={index} className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs px-2 py-1 rounded">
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
            </div>
          )}

          {activeTab === 'incidents' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Safety Incidents</h3>
                <button 
                  onClick={() => setShowCreateIncident(true)}
                  className="text-white px-4 py-2 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  style={{ background: currentTheme.gradients.secondary }}
                >
                  <Plus className="h-4 w-4" />
                  <span>Report Incident</span>
                </button>
              </div>

              <div className="space-y-4">
                {mockIncidents.map((incident) => (
                  <div key={incident.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{incident.title}</h3>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(incident.status)}`}>
                            {incident.status}
                          </span>
                          <span className={`text-sm font-medium ${getSeverityColor(incident.severity)}`}>
                            {incident.severity}
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-3">{incident.description}</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <div>
                            <span className="font-medium">Location:</span> {incident.location}
                          </div>
                          <div>
                            <span className="font-medium">Reported by:</span> {incident.reportedBy}
                          </div>
                          <div>
                            <span className="font-medium">Date:</span> {new Date(incident.dateOccurred).toLocaleDateString()}
                          </div>
                        </div>
                        {incident.correctiveActions.length > 0 && (
                          <div className="mt-3">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Corrective Actions:</span>
                            <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 mt-1">
                              {incident.correctiveActions.map((action, index) => (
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

          {activeTab === 'environmental' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Environmental Monitoring</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {mockEnvironmentalData.map((data) => (
                  <div key={data.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100">{data.parameter}</h4>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(data.status)}`}>
                        {data.status}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Current Value:</span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">{data.value} {data.unit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Limit:</span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">{data.limit} {data.unit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Location:</span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">{data.location}</span>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Last updated: {new Date(data.timestamp).toLocaleString()}
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full transition-all duration-500"
                          style={{ 
                            background: data.status === 'normal' ? currentTheme.colors.success :
                                       data.status === 'warning' ? currentTheme.colors.warning :
                                       currentTheme.colors.error,
                            width: `${Math.min((data.value / data.limit) * 100, 100)}%` 
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'training' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Safety Training Programs</h3>
                <button 
                  onClick={() => setShowCreateTraining(true)}
                  className="text-white px-4 py-2 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  style={{ background: currentTheme.gradients.button }}
                >
                  <Plus className="h-4 w-4" />
                  <span>Schedule Training</span>
                </button>
              </div>

              <div className="space-y-4">
                {mockTraining.map((training) => (
                  <div key={training.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{training.title}</h3>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(training.status)}`}>
                            {training.status}
                          </span>
                          <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs px-2 py-1 rounded-full">
                            {training.type}
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-3">{training.description}</p>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <div>
                            <span className="font-medium">Duration:</span> {training.duration} hours
                          </div>
                          <div>
                            <span className="font-medium">Instructor:</span> {training.instructor}
                          </div>
                          <div>
                            <span className="font-medium">Participants:</span> {training.participants.length}/{training.maxParticipants}
                          </div>
                          <div>
                            <span className="font-medium">Scheduled:</span> {new Date(training.scheduledDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'emergency' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Emergency Response</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <AlertTriangle className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.error }} />
                  <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Emergency Procedures</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">Quick access to emergency response procedures</p>
                  <button 
                    className="w-full text-white py-2 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                    style={{ background: currentTheme.colors.error }}
                  >
                    View Procedures
                  </button>
                </div>
                <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <Users className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.primary }} />
                  <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Emergency Contacts</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">Emergency response team contacts</p>
                  <button 
                    className="w-full text-white py-2 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                    style={{ background: currentTheme.colors.primary }}
                  >
                    View Contacts
                  </button>
                </div>
                <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <Activity className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.warning }} />
                  <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Emergency Drills</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">Schedule and track emergency drills</p>
                  <button 
                    className="w-full text-white py-2 px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                    style={{ background: currentTheme.colors.warning }}
                  >
                    Schedule Drill
                  </button>
                </div>
              </div>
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

      {/* Create Incident Modal */}
      {showCreateIncident && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Report Safety Incident</h2>
            <form 
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setShowCreateIncident(false);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Incident Title
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Brief title of the incident"
                    required
                  />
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
                    <option value="injury">Injury</option>
                    <option value="near_miss">Near Miss</option>
                    <option value="property_damage">Property Damage</option>
                    <option value="environmental">Environmental</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Incident location"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Date & Time Occurred
                  </label>
                  <input
                    type="datetime-local"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Reported By
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Reporter name"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Incident Description
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Detailed description of what happened..."
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Immediate Actions Taken
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="What immediate actions were taken..."
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateIncident(false)}
                  className="px-6 py-2 glass rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: currentTheme.gradients.button }}
                >
                  Report Incident
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
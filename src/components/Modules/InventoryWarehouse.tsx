import React, { useState } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  MapPin, 
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Edit,
  Trash2,
  Download,
  QrCode,
  BarChart3,
  Truck,
  Shield,
  FileText,
  User,
  Calendar,
  DollarSign,
  Star,
  X,
  Check
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import type { InventoryItem, IncomingGoods } from '../../types';
import { mockIncomingGoods } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';
import { useAuthContext } from '../AuthProvider';

interface Asset {
  id: string;
  assetTag: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  serialNumber: string;
  manufacturer: string;
  model: string;
  purchaseOrderId?: string;
  supplierId: string;
  supplierName: string;
  purchaseDate: string;
  purchaseCost: number;
  currentValue: number;
  location: string;
  zone: string;
  status: 'active' | 'maintenance' | 'retired' | 'disposed' | 'pending_quality';
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  lastInspection: string;
  nextInspection: string;
  warrantyExpiry?: string;
  assignedTo?: string;
  qualityStatus: 'pending' | 'approved' | 'rejected' | 'requires_recheck';
  qualityApprovals: {
    level1?: { approver: string; date: string; status: 'approved' | 'rejected'; notes?: string };
    level2?: { approver: string; date: string; status: 'approved' | 'rejected'; notes?: string };
    level3?: { approver: string; date: string; status: 'approved' | 'rejected'; notes?: string };
  };
  imsCompliant: boolean;
  certifications: string[];
  maintenanceHistory: MaintenanceRecord[];
  documents: string[];
}

interface MaintenanceRecord {
  id: string;
  date: string;
  type: 'preventive' | 'corrective' | 'inspection';
  description: string;
  performedBy: string;
  cost: number;
  nextDue?: string;
}

interface StockItem {
  id: string;
  itemCode: string;
  name: string;
  category: string;
  description: string;
  unit: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  reorderPoint: number;
  unitCost: number;
  totalValue: number;
  location: string;
  supplierId: string;
  supplierName: string;
  lastReceived: string;
  expiryDate?: string;
  batchNumber?: string;
  qualityStatus: 'pending' | 'approved' | 'rejected';
  imsApproved: boolean;
}

interface QualityInspection {
  id: string;
  assetId: string;
  inspectionType: 'incoming' | 'periodic' | 'pre_deployment';
  inspector: string;
  inspectionDate: string;
  status: 'pending' | 'in_progress' | 'completed';
  result: 'pass' | 'fail' | 'conditional';
  findings: string;
  corrective_actions?: string[];
  approvalLevel: 1 | 2 | 3;
  nextApprover?: string;
}

const mockAssets: Asset[] = [
  {
    id: '1',
    assetTag: 'CMSL-EQ-001',
    name: 'High Pressure Cleaning System',
    category: 'Equipment',
    subcategory: 'Cleaning Equipment',
    description: 'Industrial high-pressure cleaning system for reactor maintenance',
    serialNumber: 'HPC-2024-001',
    manufacturer: 'Industrial Solutions Ltd',
    model: 'HPC-5000',
    purchaseOrderId: 'PO-2024-001',
    supplierId: 'sup-1',
    supplierName: 'Industrial Equipment Ltd',
    purchaseDate: '2024-02-15',
    purchaseCost: 500000,
    currentValue: 475000,
    location: 'Warehouse A',
    zone: 'Zone-1',
    status: 'active',
    condition: 'excellent',
    lastInspection: '2024-02-20',
    nextInspection: '2024-05-20',
    warrantyExpiry: '2025-02-15',
    assignedTo: 'John Smith',
    qualityStatus: 'approved',
    qualityApprovals: {
      level1: { approver: 'Sarah Davis', date: '2024-02-16', status: 'approved', notes: 'All specifications met' },
      level2: { approver: 'Mike Johnson', date: '2024-02-17', status: 'approved', notes: 'Safety compliance verified' },
      level3: { approver: 'Emily Wilson', date: '2024-02-18', status: 'approved', notes: 'IMS certification complete' }
    },
    imsCompliant: true,
    certifications: ['ISO 9001', 'CE Marking', 'ATEX'],
    maintenanceHistory: [
      {
        id: '1',
        date: '2024-02-20',
        type: 'inspection',
        description: 'Quarterly safety inspection',
        performedBy: 'John Smith',
        cost: 5000,
        nextDue: '2024-05-20'
      }
    ],
    documents: ['manual.pdf', 'warranty.pdf', 'inspection_report.pdf']
  },
  {
    id: '2',
    assetTag: 'CMSL-EQ-002',
    name: 'Catalyst Loading System',
    category: 'Equipment',
    subcategory: 'Loading Equipment',
    description: 'Automated catalyst loading system with precision controls',
    serialNumber: 'CLS-2024-002',
    manufacturer: 'Catalyst Systems Inc',
    model: 'CLS-Auto-3000',
    supplierId: 'sup-2',
    supplierName: 'Catalyst Equipment Co',
    purchaseDate: '2024-01-20',
    purchaseCost: 750000,
    currentValue: 720000,
    location: 'Warehouse B',
    zone: 'Zone-2',
    status: 'pending_quality',
    condition: 'good',
    lastInspection: '2024-01-25',
    nextInspection: '2024-04-25',
    qualityStatus: 'pending',
    qualityApprovals: {
      level1: { approver: 'Sarah Davis', date: '2024-01-26', status: 'approved', notes: 'Initial inspection passed' }
    },
    imsCompliant: false,
    certifications: ['ISO 9001'],
    maintenanceHistory: [],
    documents: ['manual.pdf', 'calibration_cert.pdf']
  }
];

const mockStockItems: StockItem[] = [
  {
    id: '1',
    itemCode: 'PPE-001',
    name: 'Safety Helmets',
    category: 'PPE',
    description: 'Industrial safety helmets with chin strap',
    unit: 'pieces',
    currentStock: 25,
    minStock: 10,
    maxStock: 50,
    reorderPoint: 15,
    unitCost: 15000,
    totalValue: 375000,
    location: 'Warehouse A - PPE Section',
    supplierId: 'sup-3',
    supplierName: 'Safety Equipment Ltd',
    lastReceived: '2024-02-10',
    qualityStatus: 'pending',
    imsApproved: true
  },
  {
    id: '2',
    itemCode: 'CHEM-001',
    name: 'Cleaning Solvent',
    category: 'Chemicals',
    description: 'Industrial cleaning solvent for equipment maintenance',
    unit: 'liters',
    currentStock: 150,
    minStock: 50,
    maxStock: 300,
    reorderPoint: 75,
    unitCost: 2500,
    totalValue: 375000,
    location: 'Warehouse C - Chemical Storage',
    supplierId: 'sup-4',
    supplierName: 'Chemical Supplies Co',
    lastReceived: '2024-02-18',
    expiryDate: '2025-02-18',
    batchNumber: 'CS-2024-001',
    qualityStatus: 'pending',
    imsApproved: false
  }
];

const mockQualityInspections: QualityInspection[] = [
  {
    id: '1',
    assetId: '2',
    inspectionType: 'incoming',
    inspector: 'Sarah Davis',
    inspectionDate: '2024-01-26',
    status: 'in_progress',
    result: 'conditional',
    findings: 'Equipment meets basic specifications but requires calibration verification',
    corrective_actions: ['Perform calibration check', 'Update documentation'],
    approvalLevel: 2,
    nextApprover: 'Mike Johnson'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return 'bg-green-100 text-green-800';
    case 'maintenance': return 'bg-yellow-100 text-yellow-800';
    case 'retired': return 'bg-gray-100 text-gray-800';
    case 'disposed': return 'bg-red-100 text-red-800';
    case 'pending_quality': return 'bg-blue-100 text-blue-800';
    case 'approved': return 'bg-green-100 text-green-800';
    case 'rejected': return 'bg-red-100 text-red-800';
    case 'pending': return 'bg-yellow-100 text-yellow-800';
    case 'requires_recheck': return 'bg-orange-100 text-orange-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getConditionColor = (condition: string) => {
  switch (condition) {
    case 'excellent': return 'text-green-600';
    case 'good': return 'text-blue-600';
    case 'fair': return 'text-yellow-600';
    case 'poor': return 'text-red-600';
    default: return 'text-gray-600';
  }
};

const getStockStatus = (current: number, min: number, reorder: number) => {
  if (current <= min) return { status: 'critical', color: 'text-red-600', bg: 'bg-red-100' };
  if (current <= reorder) return { status: 'low', color: 'text-orange-600', bg: 'bg-orange-100' };
  return { status: 'normal', color: 'text-green-600', bg: 'bg-green-100' };
};

export function InventoryWarehouse() {
  const { currentTheme } = useTheme();
  const { formatCurrency } = useCurrency();
  const { user } = useAuthContext();
  const [incomingGoods, setIncomingGoods] = useState<IncomingGoods[]>(mockIncomingGoods);
  const [showInspectionModal, setShowInspectionModal] = useState(false);
  const [inspectionType, setInspectionType] = useState<string>('');
  const [selectedInspectionItem, setSelectedInspectionItem] = useState<IncomingGoods | null>(null);
  const [activeTab, setActiveTab] = useState<'quality' | 'overview' | 'assets' | 'stock' | 'reports'>('quality');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const handleInspectionAction = (item: IncomingGoods, stage: 'qa' | 'hse' | 'procurement' | 'payment') => {
    setSelectedInspectionItem(item);
    setInspectionType(stage);
    setShowInspectionModal(true);
  };

  const handleInspectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const decision = formData.get('decision') as string;
    const comments = formData.get('comments') as string;
    
    if (selectedInspectionItem && inspectionType) {
      // Update the item status based on inspection type and decision
      setIncomingGoods(prevGoods => 
        prevGoods.map(item => {
          if (item.id === selectedInspectionItem.id) {
            const updatedItem = { ...item };
            
            if (inspectionType === 'qa') {
              updatedItem.qaStatus = decision === 'approve' ? 'approved' : 'rejected';
              updatedItem.qaInspector = user?.firstName + ' ' + user?.lastName;
              updatedItem.qaDate = new Date().toISOString().split('T')[0];
              updatedItem.qaComments = comments;
            } else if (inspectionType === 'hse') {
              updatedItem.hseStatus = decision === 'approve' ? 'approved' : 'rejected';
              updatedItem.hseInspector = user?.firstName + ' ' + user?.lastName;
              updatedItem.hseDate = new Date().toISOString().split('T')[0];
              updatedItem.hseComments = comments;
            } else if (inspectionType === 'procurement') {
              updatedItem.procurementStatus = decision === 'approve' ? 'approved' : 'rejected';
              updatedItem.procurementOfficer = user?.firstName + ' ' + user?.lastName;
              updatedItem.procurementDate = new Date().toISOString().split('T')[0];
              updatedItem.procurementComments = comments;
            }
            
            return updatedItem;
          }
          return item;
        })
      );
      
      // In a real app, you would update the state or make an API call here
    }
    setShowInspectionModal(false);
    setSelectedInspectionItem(null);
    setInspectionType('');
  };
  const [showAddAssetModal, setShowAddAssetModal] = useState(false);
  const [showAddStockModal, setShowAddStockModal] = useState(false);
  const [showQualityModal, setShowQualityModal] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [showAssetDetails, setShowAssetDetails] = useState(false);

  const filteredAssets = mockAssets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.assetTag.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.serialNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || asset.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesStatus = selectedStatus === 'all' || asset.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const filteredStock = mockStockItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.itemCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category.toLowerCase() === selectedCategory.toLowerCase();
    
    return matchesSearch && matchesCategory;
  });

  const totalAssets = mockAssets.length;
  const activeAssets = mockAssets.filter(a => a.status === 'active').length;
  const pendingQuality = mockAssets.filter(a => a.qualityStatus === 'pending').length;
  const imsCompliant = mockAssets.filter(a => a.imsCompliant).length;
  const totalValue = mockAssets.reduce((sum, a) => sum + a.currentValue, 0);
  const lowStockItems = mockStockItems.filter(item => item.currentStock <= item.reorderPoint).length;

  const renderApprovalProgress = (approvals: Asset['qualityApprovals']) => {
    const levels = [
      { key: 'level1', label: 'QC Inspector', approval: approvals.level1 },
      { key: 'level2', label: 'Safety Officer', approval: approvals.level2 },
      { key: 'level3', label: 'IMS Manager', approval: approvals.level3 }
    ];

    return (
      <div className="space-y-2">
        {levels.map((level, index) => (
          <div key={level.key} className="flex items-center space-x-3">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
              level.approval?.status === 'approved' ? 'bg-green-500' :
              level.approval?.status === 'rejected' ? 'bg-red-500' :
              'bg-gray-300'
            }`}>
              {level.approval?.status === 'approved' && <Check className="h-3 w-3 text-white" />}
              {level.approval?.status === 'rejected' && <X className="h-3 w-3 text-white" />}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{level.label}</span>
                {level.approval && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {level.approval.approver} - {new Date(level.approval.date).toLocaleDateString()}
                  </span>
                )}
              </div>
              {level.approval?.notes && (
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{level.approval.notes}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Inventory & Warehouse Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Comprehensive asset tracking with procurement integration and quality certification</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowAddAssetModal(true)}
            className="text-white px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            style={{ background: currentTheme.gradients.button }}
          >
            <Plus className="h-4 w-4" />
            <span>Add Asset</span>
          </button>
          <button 
            onClick={() => setShowAddStockModal(true)}
            className="text-white px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            style={{ background: currentTheme.gradients.secondary }}
          >
            <Plus className="h-4 w-4" />
            <span>Add Stock</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Assets</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{totalAssets}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.gradients.primary }}
            >
              <Package className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Assets</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{activeAssets}</p>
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
              <p className="text-sm text-gray-600 dark:text-gray-400">Pending Quality</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{pendingQuality}</p>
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
              <p className="text-sm text-gray-600 dark:text-gray-400">IMS Compliant</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{imsCompliant}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.gradients.secondary }}
            >
              <Shield className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Value</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{formatCurrency(totalValue, false)}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.accent }}
            >
              <DollarSign className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Low Stock</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{lowStockItems}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.error }}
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
              onClick={() => setActiveTab('quality')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'quality'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'quality' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Quality Inspections
              {mockIncomingGoods.filter(g => g.qaStatus === 'pending' || g.hseStatus === 'pending' || g.procurementStatus === 'pending' || g.paymentStatus === 'pending').length > 0 && (
                <span 
                  className="ml-2 text-white text-xs rounded-full px-2 py-1 animate-pulse"
                  style={{ background: currentTheme.colors.error }}
                >
                  {mockIncomingGoods.filter(g => g.qaStatus === 'pending' || g.hseStatus === 'pending' || g.procurementStatus === 'pending' || g.paymentStatus === 'pending').length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'overview'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'overview' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('assets')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'assets'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'assets' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Assets
              {pendingQuality > 0 && (
                <span 
                  className="ml-2 text-white text-xs rounded-full px-2 py-1"
                  style={{ background: currentTheme.colors.warning }}
                >
                  {pendingQuality}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('stock')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'stock'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'stock' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Stock Items
              {lowStockItems > 0 && (
                <span 
                  className="ml-2 text-white text-xs rounded-full px-2 py-1"
                  style={{ background: currentTheme.colors.error }}
                >
                  {lowStockItems}
                </span>
              )}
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

        {/* Search and Filters */}
        <div className="p-6 border-b border-white/20 dark:border-gray-700/50">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1">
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
            <div className="flex space-x-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
              >
                <option value="all">All Categories</option>
                <option value="equipment">Equipment</option>
                <option value="tools">Tools</option>
                <option value="ppe">PPE</option>
                <option value="chemicals">Chemicals</option>
                <option value="spare_parts">Spare Parts</option>
              </select>
              {activeTab === 'assets' && (
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-3 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="pending_quality">Pending Quality</option>
                  <option value="retired">Retired</option>
                </select>
              )}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'quality' && (
            <div className="space-y-6">
              <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-xl p-4">
                <div className="flex items-center">
                  <AlertTriangle className="h-5 w-5 text-orange-600 mr-2" />
                  <h3 className="text-lg font-semibold text-orange-800 dark:text-orange-200">Goods Awaiting Inspection</h3>
                </div>
                <p className="text-orange-700 dark:text-orange-300 mt-1">
                  {mockIncomingGoods.filter(g => g.qaStatus === 'pending' || g.hseStatus === 'pending' || g.procurementStatus === 'pending' || g.paymentStatus === 'pending').length} items require inspection and approval before entering inventory.
                </p>
              </div>
              
              <div className="space-y-4">
                {mockIncomingGoods.map((item) => (
                  <div key={item.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{item.name}</h3>
                          <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium">
                            {item.category}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                          <div>
                            <span className="font-medium">Supplier:</span> {item.supplier}
                          </div>
                          <div>
                            <span className="font-medium">PO Number:</span> {item.poNumber}
                          </div>
                          <div>
                            <span className="font-medium">Quantity:</span> {item.quantity} {item.unit}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* 4-Stage Workflow Progress */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">Inspection Progress</h4>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Stage 1: QA/QC */}
                        <div className={`p-3 rounded-lg border-2 ${
                          item.qaStatus === 'approved' ? 'border-green-500 bg-green-50 dark:bg-green-900/20' :
                          item.qaStatus === 'rejected' ? 'border-red-500 bg-red-50 dark:bg-red-900/20' :
                          'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                        }`}>
                          <div className="flex items-center space-x-2 mb-2">
                            <div className={`w-3 h-3 rounded-full ${
                              item.qaStatus === 'approved' ? 'bg-green-500' :
                              item.qaStatus === 'rejected' ? 'bg-red-500' :
                              'bg-orange-500'
                            }`} />
                            <span className="text-sm font-medium">1. QA/QC Inspection</span>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Quality verification</p>
                          {item.qaStatus === 'pending' && (
                            <button
                              onClick={() => {
                                setSelectedInspectionItem(item);
                                setInspectionType('qa');
                                setShowInspectionModal(true);
                              }}
                              className="mt-2 w-full bg-orange-600 hover:bg-orange-700 text-white text-xs py-1 px-2 rounded transition-colors"
                            >
                              Inspect Now
                            </button>
                          )}
                        </div>
                        
                        {/* Stage 2: HSE */}
                        <div className={`p-3 rounded-lg border-2 ${
                          item.qaStatus !== 'approved' ? 'border-gray-300 bg-gray-50 dark:bg-gray-800/20 opacity-50' :
                          item.hseStatus === 'approved' ? 'border-green-500 bg-green-50 dark:bg-green-900/20' :
                          item.hseStatus === 'rejected' ? 'border-red-500 bg-red-50 dark:bg-red-900/20' :
                          'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                        }`}>
                          <div className="flex items-center space-x-2 mb-2">
                            <div className={`w-3 h-3 rounded-full ${
                              item.qaStatus !== 'approved' ? 'bg-gray-400' :
                              item.hseStatus === 'approved' ? 'bg-green-500' :
                              item.hseStatus === 'rejected' ? 'bg-red-500' :
                              'bg-orange-500'
                            }`} />
                            <span className="text-sm font-medium">2. HSE Inspection</span>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Safety compliance</p>
                          {item.qaStatus === 'approved' && item.hseStatus === 'pending' && (
                            <button
                              onClick={() => {
                                setSelectedInspectionItem(item);
                                setInspectionType('hse');
                                setShowInspectionModal(true);
                              }}
                              className="mt-2 w-full bg-orange-600 hover:bg-orange-700 text-white text-xs py-1 px-2 rounded transition-colors"
                            >
                              Inspect Now
                            </button>
                          )}
                        </div>
                        
                        {/* Stage 3: Procurement */}
                        <div className={`p-3 rounded-lg border-2 ${
                          item.hseStatus !== 'approved' ? 'border-gray-300 bg-gray-50 dark:bg-gray-800/20 opacity-50' :
                          item.procurementStatus === 'approved' ? 'border-green-500 bg-green-50 dark:bg-green-900/20' :
                          item.procurementStatus === 'rejected' ? 'border-red-500 bg-red-50 dark:bg-red-900/20' :
                          'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                        }`}>
                          <div className="flex items-center space-x-2 mb-2">
                            <div className={`w-3 h-3 rounded-full ${
                              item.hseStatus !== 'approved' ? 'bg-gray-400' :
                              item.procurementStatus === 'approved' ? 'bg-green-500' :
                              item.procurementStatus === 'rejected' ? 'bg-red-500' :
                              'bg-orange-500'
                            }`} />
                            <span className="text-sm font-medium">3. Procurement</span>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Goods receipt</p>
                          {item.hseStatus === 'approved' && item.procurementStatus === 'pending' && (
                            <button
                              onClick={() => {
                                setSelectedInspectionItem(item);
                                setInspectionType('procurement');
                                setShowInspectionModal(true);
                              }}
                              className="mt-2 w-full bg-orange-600 hover:bg-orange-700 text-white text-xs py-1 px-2 rounded transition-colors"
                            >
                              Acknowledge
                            </button>
                          )}
                        </div>
                        
                        {/* Stage 4: Payment */}
                        <div className={`p-3 rounded-lg border-2 ${
                          item.procurementStatus !== 'approved' ? 'border-gray-300 bg-gray-50 dark:bg-gray-800/20 opacity-50' :
                          item.paymentStatus === 'approved' ? 'border-green-500 bg-green-50 dark:bg-green-900/20' :
                          item.paymentStatus === 'rejected' ? 'border-red-500 bg-red-50 dark:bg-red-900/20' :
                          'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                        }`}>
                          <div className="flex items-center space-x-2 mb-2">
                            <div className={`w-3 h-3 rounded-full ${
                              item.procurementStatus !== 'approved' ? 'bg-gray-400' :
                              item.paymentStatus === 'approved' ? 'bg-green-500' :
                              item.paymentStatus === 'rejected' ? 'bg-red-500' :
                              'bg-orange-500'
                            }`} />
                            <span className="text-sm font-medium">4. Payment</span>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Authorize payment</p>
                          {item.procurementStatus === 'approved' && item.paymentStatus === 'pending' && (
                            <button
                              onClick={() => {
                                handleInspectionAction(item, 'payment');
                              }}
                              className="mt-2 w-full bg-orange-600 hover:bg-orange-700 text-white text-xs py-1 px-2 rounded transition-colors"
                            >
                              Authorize
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Assets */}
              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Recent Assets</h3>
                <div className="space-y-3">
                  {mockAssets.slice(0, 5).map((asset) => (
                    <div key={asset.id} className="flex items-center justify-between p-3 glass rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-8 h-8 rounded-lg flex items-center justify-center shadow-lg"
                          style={{ background: currentTheme.gradients.primary }}
                        >
                          <Package className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-gray-100">{asset.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{asset.assetTag}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(asset.status)}`}>
                        {asset.status.replace('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Low Stock Alerts */}
              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Low Stock Alerts</h3>
                <div className="space-y-3">
                  {mockStockItems.filter(item => item.currentStock <= item.reorderPoint).map((item) => {
                    const stockStatus = getStockStatus(item.currentStock, item.minStock, item.reorderPoint);
                    return (
                      <div key={item.id} className="flex items-center justify-between p-3 glass rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-8 h-8 rounded-lg flex items-center justify-center shadow-lg"
                            style={{ background: currentTheme.colors.error }}
                          >
                            <AlertTriangle className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-gray-100">{item.name}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{item.itemCode}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-medium ${stockStatus.color}`}>{item.currentStock} {item.unit}</p>
                          <p className="text-xs text-gray-500">Min: {item.minStock}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'assets' && (
            <div className="space-y-4">
              {filteredAssets.map((asset) => (
                <div key={asset.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{asset.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(asset.status)}`}>
                          {asset.status.replace('_', ' ')}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(asset.qualityStatus)}`}>
                          Quality: {asset.qualityStatus}
                        </span>
                        {asset.imsCompliant && (
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                            <Shield className="h-3 w-3 mr-1" />
                            IMS Compliant
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                        <div>
                          <span className="font-medium">Asset Tag:</span> {asset.assetTag}
                        </div>
                        <div>
                          <span className="font-medium">Serial:</span> {asset.serialNumber}
                        </div>
                        <div>
                          <span className="font-medium">Location:</span> {asset.location}
                        </div>
                        <div>
                          <span className="font-medium">Value:</span> {formatCurrency(asset.currentValue, false)}
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1">
                          <span className="text-gray-600 dark:text-gray-400">Condition:</span>
                          <span className={`font-medium ${getConditionColor(asset.condition)}`}>
                            {asset.condition}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-600 dark:text-gray-400">Next Inspection: {new Date(asset.nextInspection).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => {
                          setSelectedAsset(asset);
                          setShowAssetDetails(true);
                        }}
                        className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <QrCode className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Quality Approval Progress */}
                  {asset.qualityStatus !== 'approved' && (
                    <div className="mt-4 p-4 glass rounded-lg">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">Quality Approval Progress</h4>
                      {renderApprovalProgress(asset.qualityApprovals)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'stock' && (
            <div className="space-y-4">
              {filteredStock.map((item) => {
                const stockStatus = getStockStatus(item.currentStock, item.minStock, item.reorderPoint);
                return (
                  <div key={item.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{item.name}</h3>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${stockStatus.bg} ${stockStatus.color}`}>
                            {stockStatus.status}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(item.qualityStatus)}`}>
                            Quality: {item.qualityStatus}
                          </span>
                          {item.imsApproved && (
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                              <Shield className="h-3 w-3 mr-1" />
                              IMS Approved
                            </span>
                          )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                          <div>
                            <span className="font-medium">Item Code:</span> {item.itemCode}
                          </div>
                          <div>
                            <span className="font-medium">Current Stock:</span> {item.currentStock} {item.unit}
                          </div>
                          <div>
                            <span className="font-medium">Min Stock:</span> {item.minStock} {item.unit}
                          </div>
                          <div>
                            <span className="font-medium">Unit Cost:</span> {formatCurrency(item.unitCost, false)}
                          </div>
                          <div>
                            <span className="font-medium">Total Value:</span> {formatCurrency(item.totalValue, false)}
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4 text-gray-500" />
                            <span className="text-gray-600 dark:text-gray-400">{item.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Truck className="h-4 w-4 text-gray-500" />
                            <span className="text-gray-600 dark:text-gray-400">{item.supplierName}</span>
                          </div>
                          {item.expiryDate && (
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4 text-gray-500" />
                              <span className="text-gray-600 dark:text-gray-400">Expires: {new Date(item.expiryDate).toLocaleDateString()}</span>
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
                        {item.currentStock <= item.reorderPoint && (
                          <button 
                            className="px-3 py-1 text-white text-sm rounded-lg transition-all duration-300"
                            style={{ background: currentTheme.colors.warning }}
                          >
                            Reorder
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Stock Level Progress Bar */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Stock Level</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {item.currentStock} / {item.maxStock} {item.unit}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                        <div 
                          className="h-3 rounded-full transition-all duration-500"
                          style={{ 
                            background: item.currentStock <= item.minStock ? currentTheme.colors.error :
                                       item.currentStock <= item.reorderPoint ? currentTheme.colors.warning :
                                       currentTheme.colors.success,
                            width: `${Math.min((item.currentStock / item.maxStock) * 100, 100)}%` 
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer">
                <BarChart3 className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.primary }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Asset Utilization Report</h3>
                <p className="text-gray-600 dark:text-gray-400">Track asset usage and performance metrics</p>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer">
                <DollarSign className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.success }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Financial Report</h3>
                <p className="text-gray-600 dark:text-gray-400">Asset values, depreciation, and cost analysis</p>
              </div>
              <div className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer">
                <Shield className="h-8 w-8 mb-4" style={{ color: currentTheme.colors.accent }} />
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">Compliance Report</h3>
                <p className="text-gray-600 dark:text-gray-400">IMS compliance status and quality metrics</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Inspection Modal */}
      {showInspectionModal && selectedInspectionItem && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Quality Inspection: {selectedInspectionItem.name}
            </h2>
            
            <div className="space-y-4 mb-6">
              <div className="glass rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Item Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">PO Number:</span> {selectedInspectionItem.poNumber}
                  </div>
                  <div>
                    <span className="font-medium">Supplier:</span> {selectedInspectionItem.supplier}
                  </div>
                  <div>
                    <span className="font-medium">Quantity:</span> {selectedInspectionItem.quantity}
                  </div>
                  <div>
                    <span className="font-medium">Received:</span> {new Date(selectedInspectionItem.receivedDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
            
            <form 
              className="space-y-4"
              onSubmit={handleInspectionSubmit}
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Inspection Decision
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
                  Inspection Comments
                </label>
                <textarea
                  name="comments"
                  rows={4}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Enter your inspection notes, findings, or reasons for rejection..."
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowInspectionModal(false);
                    setSelectedInspectionItem(null);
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
                  Submit Inspection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Asset Details Modal */}
      {showAssetDetails && selectedAsset && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{selectedAsset.name}</h2>
              <button
                onClick={() => setShowAssetDetails(false)}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="glass rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Asset Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Asset Tag:</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">{selectedAsset.assetTag}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Serial Number:</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">{selectedAsset.serialNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Manufacturer:</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">{selectedAsset.manufacturer}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Model:</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">{selectedAsset.model}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Purchase Cost:</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">{formatCurrency(selectedAsset.purchaseCost, false)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Current Value:</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">{formatCurrency(selectedAsset.currentValue, false)}</span>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Certifications</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedAsset.certifications.map((cert, index) => (
                      <span key={index} className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs px-2 py-1 rounded-full">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="glass rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Quality Approval Status</h3>
                  {renderApprovalProgress(selectedAsset.qualityApprovals)}
                </div>

                <div className="glass rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Maintenance History</h3>
                  <div className="space-y-2">
                    {selectedAsset.maintenanceHistory.map((record) => (
                      <div key={record.id} className="p-3 glass rounded-lg">
                        <div className="flex justify-between items-start mb-1">
                          <span className="font-medium text-gray-900 dark:text-gray-100">{record.type}</span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">{new Date(record.date).toLocaleDateString()}</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{record.description}</p>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-sm text-gray-600 dark:text-gray-400">By: {record.performedBy}</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{formatCurrency(record.cost, false)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Asset Modal */}
      {showAddAssetModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Add New Asset</h2>
            <form 
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                setShowAddAssetModal(false);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Asset Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter asset name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Asset Tag
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="CMSL-EQ-XXX"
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
                    <option value="equipment">Equipment</option>
                    <option value="tools">Tools</option>
                    <option value="vehicles">Vehicles</option>
                    <option value="furniture">Furniture</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Serial Number
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter serial number"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Manufacturer
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter manufacturer"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Model
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter model"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Purchase Cost (NGN)
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="0"
                    min="0"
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
                    placeholder="Warehouse A"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Supplier
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Supplier</option>
                    <option value="sup-1">Industrial Equipment Ltd</option>
                    <option value="sup-2">Catalyst Equipment Co</option>
                    <option value="sup-3">Safety Equipment Ltd</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Purchase Date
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
                  rows={3}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Asset description..."
                  required
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddAssetModal(false)}
                  className="px-6 py-2 glass rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: currentTheme.gradients.button }}
                >
                  Add Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Stock Modal */}
      {showAddStockModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Add Stock Item</h2>
            <form 
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setShowAddStockModal(false);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Item Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Enter item name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Item Code
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="PPE-XXX"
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
                    <option value="ppe">PPE</option>
                    <option value="chemicals">Chemicals</option>
                    <option value="spare_parts">Spare Parts</option>
                    <option value="consumables">Consumables</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Unit
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Unit</option>
                    <option value="pieces">Pieces</option>
                    <option value="liters">Liters</option>
                    <option value="kg">Kilograms</option>
                    <option value="meters">Meters</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Current Stock
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="0"
                    min="0"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Minimum Stock
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="0"
                    min="0"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Maximum Stock
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="0"
                    min="0"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Unit Cost (NGN)
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="0"
                    min="0"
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
                    placeholder="Warehouse A - Section 1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Supplier
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Supplier</option>
                    <option value="sup-3">Safety Equipment Ltd</option>
                    <option value="sup-4">Chemical Supplies Co</option>
                    <option value="sup-5">Industrial Parts Inc</option>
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
                  placeholder="Item description..."
                  required
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddStockModal(false)}
                  className="px-6 py-2 glass rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: currentTheme.gradients.button }}
                >
                  Add Stock Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quality Inspection Modal */}
      {showQualityModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">New Quality Inspection</h2>
            <form 
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setShowQualityModal(false);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Asset/Item
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Asset/Item</option>
                    {mockAssets.map(asset => (
                      <option key={asset.id} value={asset.id}>{asset.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Inspection Type
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="incoming">Incoming Inspection</option>
                    <option value="periodic">Periodic Inspection</option>
                    <option value="pre_deployment">Pre-Deployment</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Inspector
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    placeholder="Inspector name"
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
                    Result
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Result</option>
                    <option value="pass">Pass</option>
                    <option value="fail">Fail</option>
                    <option value="conditional">Conditional</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Approval Level
                  </label>
                  <select 
                    className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                    required
                  >
                    <option value="">Select Level</option>
                    <option value="1">Level 1 - QC Inspector</option>
                    <option value="2">Level 2 - Safety Officer</option>
                    <option value="3">Level 3 - IMS Manager</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Findings
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Detailed inspection findings..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Corrective Actions (if any)
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="List corrective actions required..."
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowQualityModal(false)}
                  className="px-6 py-2 glass rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: currentTheme.gradients.button }}
                >
                  Create Inspection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
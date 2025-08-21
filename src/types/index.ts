// User roles
export type UserRole = 'administrator' | 'project_manager' | 'safety_officer' | 'qa_qc_engineer' | 'personnel' | 'client';

// Base interfaces
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  jobTitle: string;
  department: string;
  certifications?: string[];
  isActive: boolean;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  clientId: string;
  clientName: string;
  projectManagerId: string;
  status: 'planning' | 'active' | 'on_hold' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  startDate: string;
  endDate: string;
  budget: number;
  actualCost: number;
  progress: number;
  location: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  assigneeId: string;
  assigneeName: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high' | 'critical';
  startDate: string;
  dueDate: string;
  estimatedHours: number;
  actualHours: number;
  dependencies: string[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface GanttTask {
  id: string;
  name: string;
  start: Date;
  end: Date;
  progress: number;
  dependencies: string[];
  type: 'task' | 'milestone' | 'project';
}

export interface Resource {
  id: string;
  name: string;
  type: 'personnel' | 'equipment' | 'material';
  availability: number;
  cost: number;
  skills?: string[];
  certifications?: string[];
}

export interface JSA {
  id: string;
  projectId: string;
  title: string;
  jobDescription: string;
  hazards: Array<{
    id: string;
    description: string;
    riskLevel: 'low' | 'medium' | 'high' | 'critical';
    controlMeasures: string[];
  }>;
  controlMeasures: string[];
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  createdBy: string;
  approvedBy?: string;
  createdAt: string;
  approvedAt?: string;
}

export interface PTW {
  id: string;
  jsaId: string;
  projectId: string;
  workDescription: string;
  location: string;
  startDateTime: string;
  endDateTime: string;
  status: 'draft' | 'active' | 'completed' | 'cancelled';
  issuedBy: string;
  approvedBy: string;
  requirements: string[];
  createdAt: string;
}

export interface QualityCheck {
  id: string;
  projectId: string;
  taskId: string;
  checklistId: string;
  performedBy: string;
  date: string;
  status: 'pass' | 'fail' | 'conditional';
  notes: string;
  attachments: string[];
}

export interface NonConformity {
  id: string;
  projectId: string;
  title: string;
  description: string;
  severity: 'minor' | 'major' | 'critical';
  category: 'quality' | 'safety' | 'procedural' | 'environmental';
  raisedBy: string;
  assignedTo: string;
  status: 'open' | 'investigating' | 'resolved' | 'closed';
  dueDate: string;
  correctiveActions: string[];
  createdAt: string;
}

export interface Invoice {
  id: string;
  projectId: string;
  clientId: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  issueDate: string;
  dueDate: string;
  items: Array<{
    id: string;
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }>;
  notes?: string;
}

export interface Expense {
  id: string;
  projectId: string;
  category: string;
  description: string;
  amount: number;
  currency: string;
  date: string;
  submittedBy: string;
  approvedBy?: string;
  status: 'pending' | 'approved' | 'rejected';
  receipt?: string;
}

export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  completedProjects: number;
  overdueProjects: number;
  totalTasks: number;
  completedTasks: number;
  pendingApprovals: number;
  safetyIncidents: number;
  budgetUtilization: number;
  teamUtilization: number;
}

// Procurement and Inventory types
export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  projectId: string;
  items: Array<{
    id: string;
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }>;
  totalAmount: number;
  currency: string;
  status: 'draft' | 'sent' | 'acknowledged' | 'delivered' | 'cancelled';
  requestedBy: string;
  approvedBy: string;
  orderDate: string;
  expectedDelivery: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  rating: number;
  categories: string[];
  isActive: boolean;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  sku: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitPrice: number;
  location: string;
  lastUpdated: string;
}

export interface IncomingGoods {
  id: string;
  poNumber: string;
  supplierName: string;
  itemName: string;
  quantity: number;
  receivedDate: string;
  qaStatus: 'pending' | 'approved' | 'rejected';
  hseStatus: 'pending' | 'approved' | 'rejected';
  procurementStatus: 'pending' | 'approved' | 'rejected';
  paymentStatus: 'pending' | 'approved' | 'rejected';
  qaInspector?: string;
  hseInspector?: string;
  procurementOfficer?: string;
  qaDate?: string;
  hseDate?: string;
  procurementDate?: string;
  qaComments?: string;
  hseComments?: string;
  procurementComments?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

// Mock data
export const mockIncomingGoods: IncomingGoods[] = [
  {
    id: '1',
    poNumber: 'PO-2024-001',
    supplierName: 'Industrial Equipment Ltd',
    itemName: 'High-pressure cleaning equipment',
    quantity: 2,
    receivedDate: '2024-02-20',
    qaStatus: 'pending',
    hseStatus: 'pending',
    procurementStatus: 'pending',
    paymentStatus: 'pending',
    priority: 'urgent'
  },
  {
    id: '2',
    poNumber: 'PO-2024-002',
    supplierName: 'Safety Solutions Inc',
    itemName: 'Safety Helmets',
    quantity: 50,
    receivedDate: '2024-02-19',
    qaStatus: 'approved',
    hseStatus: 'pending',
    procurementStatus: 'pending',
    paymentStatus: 'pending',
    qaInspector: 'John Smith',
    qaDate: '2024-02-19',
    qaComments: 'All items meet quality standards',
    priority: 'high'
  },
  {
    id: '3',
    poNumber: 'PO-2024-003',
    supplierName: 'Chemical Supplies Co',
    itemName: 'Catalyst Materials',
    quantity: 10,
    receivedDate: '2024-02-18',
    qaStatus: 'approved',
    hseStatus: 'approved',
    procurementStatus: 'pending',
    paymentStatus: 'pending',
    qaInspector: 'Jane Doe',
    hseInspector: 'Mike Johnson',
    qaDate: '2024-02-18',
    hseDate: '2024-02-19',
    qaComments: 'Chemical composition verified',
    hseComments: 'All safety protocols met',
    priority: 'medium'
  }
];
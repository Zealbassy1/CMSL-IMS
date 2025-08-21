import React, { useState } from 'react';
import { 
  FileText, 
  Folder, 
  Upload, 
  Shield, 
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  Star,
  Clock,
  User
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  category: string;
  tags: string[];
  isStarred: boolean;
}

const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Project Safety Manual.pdf',
    type: 'PDF',
    size: '2.4 MB',
    uploadedBy: 'John Smith',
    uploadedAt: '2024-02-20',
    category: 'Safety',
    tags: ['safety', 'manual', 'procedures'],
    isStarred: true
  },
  {
    id: '2',
    name: 'Catalyst Specifications.docx',
    type: 'DOCX',
    size: '1.2 MB',
    uploadedBy: 'Sarah Davis',
    uploadedAt: '2024-02-19',
    category: 'Technical',
    tags: ['catalyst', 'specifications', 'technical'],
    isStarred: false
  },
  {
    id: '3',
    name: 'Equipment Inspection Report.xlsx',
    type: 'XLSX',
    size: '856 KB',
    uploadedBy: 'Mike Johnson',
    uploadedAt: '2024-02-18',
    category: 'Reports',
    tags: ['inspection', 'equipment', 'report'],
    isStarred: false
  }
];

const mockFolders = [
  { id: '1', name: 'Safety Documents', count: 15, color: 'bg-red-500' },
  { id: '2', name: 'Technical Specifications', count: 23, color: 'bg-blue-500' },
  { id: '3', name: 'Project Reports', count: 8, color: 'bg-green-500' },
  { id: '4', name: 'Compliance Records', count: 12, color: 'bg-purple-500' }
];

export function DocumentRepository() {
  const { currentTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'documents' | 'folders' | 'recent' | 'starred'>('documents');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showUploadModal, setShowUploadModal] = useState(false);

  const filteredDocuments = mockDocuments.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || doc.category.toLowerCase() === selectedCategory.toLowerCase();
    
    if (activeTab === 'starred') {
      return matchesSearch && matchesCategory && doc.isStarred;
    }
    
    return matchesSearch && matchesCategory;
  });

  const getFileIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf': return '📄';
      case 'docx': case 'doc': return '📝';
      case 'xlsx': case 'xls': return '📊';
      case 'pptx': case 'ppt': return '📋';
      default: return '📄';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Document Repository</h1>
          <p className="text-gray-600 dark:text-gray-400">Secure document storage with role-based access control</p>
        </div>
        <button 
          onClick={() => setShowUploadModal(true)}
          className="text-white px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          style={{ background: currentTheme.gradients.button }}
        >
          <Upload className="h-4 w-4" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Documents</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{mockDocuments.length}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.gradients.primary }}
            >
              <FileText className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Folders</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{mockFolders.length}</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.gradients.secondary }}
            >
              <Folder className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Storage Used</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">4.5 GB</p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.accent }}
            >
              <Shield className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        <div className="morphism rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Starred</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {mockDocuments.filter(d => d.isStarred).length}
              </p>
            </div>
            <div 
              className="p-3 rounded-xl shadow-lg"
              style={{ background: currentTheme.colors.warning }}
            >
              <Star className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="morphism rounded-2xl shadow-xl">
        <div className="border-b border-white/20 dark:border-gray-700/50">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('documents')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'documents'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'documents' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              All Documents
            </button>
            <button
              onClick={() => setActiveTab('folders')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'folders'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'folders' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Folders
            </button>
            <button
              onClick={() => setActiveTab('recent')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'recent'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'recent' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Recent
            </button>
            <button
              onClick={() => setActiveTab('starred')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'starred'
                  ? 'text-white border-white'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              style={activeTab === 'starred' ? { 
                color: currentTheme.colors.primary,
                borderColor: currentTheme.colors.primary 
              } : {}}
            >
              Starred
              {mockDocuments.filter(d => d.isStarred).length > 0 && (
                <span 
                  className="ml-2 text-white text-xs rounded-full px-2 py-1"
                  style={{ background: currentTheme.colors.warning }}
                >
                  {mockDocuments.filter(d => d.isStarred).length}
                </span>
              )}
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
                  placeholder="Search documents..."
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
                <option value="safety">Safety</option>
                <option value="technical">Technical</option>
                <option value="reports">Reports</option>
                <option value="compliance">Compliance</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'documents' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDocuments.map((doc) => (
                <div key={doc.id} className="glass rounded-xl p-4 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{getFileIcon(doc.type)}</span>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 dark:text-gray-100 truncate">{doc.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{doc.size} • {doc.type}</p>
                      </div>
                    </div>
                    <button className="text-gray-400 hover:text-yellow-500 transition-colors">
                      <Star className={`h-4 w-4 ${doc.isStarred ? 'text-yellow-500 fill-current' : ''}`} />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {doc.tags.map((tag, index) => (
                      <span key={index} className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs px-2 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <User className="h-3 w-3" />
                      <span>{doc.uploadedBy}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{new Date(doc.uploadedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2 mt-3 pt-3 border-t border-white/20 dark:border-gray-700/50">
                    <button className="flex-1 text-xs py-2 px-3 glass rounded-lg hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 flex items-center justify-center space-x-1">
                      <Eye className="h-3 w-3" />
                      <span>View</span>
                    </button>
                    <button className="flex-1 text-xs py-2 px-3 glass rounded-lg hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 flex items-center justify-center space-x-1">
                      <Download className="h-3 w-3" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'folders' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {mockFolders.map((folder) => (
                <div key={folder.id} className="glass rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${folder.color} rounded-xl flex items-center justify-center shadow-lg`}>
                      <Folder className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-gray-100">{folder.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{folder.count} files</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'recent' && (
            <div className="space-y-3">
              {mockDocuments.slice(0, 5).map((doc) => (
                <div key={doc.id} className="glass rounded-xl p-4 hover:shadow-lg transition-all duration-300 flex items-center space-x-4">
                  <span className="text-xl">{getFileIcon(doc.type)}</span>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-gray-100">{doc.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Modified {new Date(doc.uploadedAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'starred' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDocuments.map((doc) => (
                <div key={doc.id} className="glass rounded-xl p-4 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{getFileIcon(doc.type)}</span>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 dark:text-gray-100 truncate">{doc.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{doc.size} • {doc.type}</p>
                      </div>
                    </div>
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {doc.tags.map((tag, index) => (
                      <span key={index} className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs px-2 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredDocuments.length === 0 && activeTab !== 'folders' && (
            <div className="text-center py-12">
              <FileText className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-lg">No documents found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="morphism rounded-2xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Upload Document</h2>
            <form 
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setShowUploadModal(false);
              }}
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Document Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="Enter document name"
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
                  <option value="safety">Safety</option>
                  <option value="technical">Technical</option>
                  <option value="reports">Reports</option>
                  <option value="compliance">Compliance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  File
                </label>
                <input
                  type="file"
                  className="w-full px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  required
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-6 py-2 glass rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ background: currentTheme.gradients.button }}
                >
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
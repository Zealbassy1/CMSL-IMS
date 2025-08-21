import React, { useState } from 'react';
import { Header } from './Layout/Header';
import { Sidebar } from './Layout/Sidebar';
import { DashboardHome } from './Modules/DashboardHome';
import { ProjectManagement } from './Modules/ProjectManagement';
import { CatalystOperations } from './Modules/CatalystOperations';
import { TaskManagement } from './Modules/TaskManagement';
import { ResourceManagement } from './Modules/ResourceManagement';
import { QualityControl } from './Modules/QualityControl';
import { HSE } from './Modules/HSE';
import { Procurement } from './Modules/Procurement';
import { Finance } from './Modules/Finance';
import { DocumentRepository } from './Modules/DocumentRepository';
import { PreMobilization } from './Modules/PreMobilization';
import { UserManagement } from './Modules/UserManagement';
import { Settings } from './Modules/Settings';
import { AIAgent } from './Modules/AIAgent';
import { InventoryWarehouse } from './Modules/InventoryWarehouse';

type ActiveModule = 
  | 'dashboard' 
  | 'projects' 
  | 'tasks'
  | 'resources'
  | 'catalyst' 
  | 'hse' 
  | 'quality'
  | 'procurement' 
  | 'finance' 
  | 'inventory'
  | 'documents' 
  | 'mobilization'
  | 'users'
  | 'ai-agent'
  | 'settings';

export function Dashboard() {
  const [activeModule, setActiveModule] = useState<ActiveModule>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <DashboardHome />;
      case 'projects':
        return <ProjectManagement />;
      case 'tasks':
        return <TaskManagement />;
      case 'resources':
        return <ResourceManagement />;
      case 'catalyst':
        return <CatalystOperations />;
      case 'hse':
        return <HSE />;
      case 'quality':
        return <QualityControl />;
      case 'procurement':
        return <Procurement />;
      case 'finance':
        return <Finance />;
      case 'inventory':
        return <InventoryWarehouse />;
      case 'documents':
        return <DocumentRepository />;
      case 'mobilization':
        return <PreMobilization />;
      case 'users':
        return <UserManagement />;
      case 'ai-agent':
        return <AIAgent />;
      case 'settings':
        return <Settings />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Header 
        onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        sidebarCollapsed={sidebarCollapsed}
        onModuleChange={setActiveModule}
      />
      <div className="flex">
        <Sidebar 
          activeModule={activeModule}
          onModuleChange={setActiveModule}
          collapsed={sidebarCollapsed}
        />
        <main className={`flex-1 transition-all duration-300 ${
          sidebarCollapsed ? 'ml-16' : 'ml-64'
        } pt-16`}>
          <div className="p-6 min-h-screen">
            {renderActiveModule()}
          </div>
        </main>
      </div>
    </div>
  );
}
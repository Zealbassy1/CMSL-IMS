import React from 'react';
import { Building2 } from 'lucide-react';

export function LoadingSpinner() {
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="text-center relative z-10">
        <div className="morphism rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-2xl animate-float">
          <Building2 className="h-10 w-10 text-blue-600 dark:text-blue-400" />
        </div>
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-white/30 border-t-white mx-auto mb-4" />
        <p className="text-white text-xl font-semibold">Loading CMSL IMS Pro...</p>
        <p className="text-white/70 text-sm mt-2">Initializing your workspace...</p>
      </div>
    </div>
  );
}
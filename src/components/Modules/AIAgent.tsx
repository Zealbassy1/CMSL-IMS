import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Paperclip, 
  MoreVertical, 
  Trash2, 
  Download,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Zap,
  Brain,
  MessageSquare,
  FileText,
  BarChart3,
  Shield,
  Lightbulb
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuthContext } from '../AuthProvider';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  attachments?: string[];
  suggestions?: string[];
}

interface AICapability {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  examples: string[];
}

const aiCapabilities: AICapability[] = [
  {
    id: 'project-analysis',
    title: 'Project Analysis',
    description: 'Analyze project performance, risks, and optimization opportunities',
    icon: BarChart3,
    examples: [
      'Analyze project budget variance',
      'Identify project risks',
      'Suggest timeline optimizations'
    ]
  },
  {
    id: 'safety-compliance',
    title: 'Safety & Compliance',
    description: 'Review safety protocols and ensure regulatory compliance',
    icon: Shield,
    examples: [
      'Review JSA completeness',
      'Check safety compliance',
      'Generate safety reports'
    ]
  },
  {
    id: 'document-assistant',
    title: 'Document Assistant',
    description: 'Help create, review, and organize project documents',
    icon: FileText,
    examples: [
      'Draft project reports',
      'Review technical documents',
      'Create meeting summaries'
    ]
  },
  {
    id: 'insights',
    title: 'Smart Insights',
    description: 'Provide data-driven insights and recommendations',
    icon: Lightbulb,
    examples: [
      'Resource utilization insights',
      'Cost optimization suggestions',
      'Performance predictions'
    ]
  }
];

const mockMessages: Message[] = [
  {
    id: '1',
    type: 'ai',
    content: 'Hello! I\'m your AI assistant for CMSL IMS Pro. I can help you with project analysis, safety compliance, document management, and provide intelligent insights. How can I assist you today?',
    timestamp: new Date(Date.now() - 300000),
    suggestions: [
      'Analyze current project status',
      'Review safety compliance',
      'Generate project report',
      'Check resource utilization'
    ]
  }
];

export function AIAgent() {
  const { currentTheme } = useTheme();
  const { user } = useAuthContext();
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [selectedCapability, setSelectedCapability] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: generateAIResponse(inputMessage),
        timestamp: new Date(),
        suggestions: generateSuggestions(inputMessage)
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('project') && lowerInput.includes('status')) {
      return 'Based on your current projects, I can see that you have 12 active projects with an average completion rate of 75%. The "Reactor Catalyst Replacement" project is ahead of schedule, while "Hydrotreater Optimization" needs attention due to resource constraints. Would you like me to provide a detailed analysis?';
    }
    
    if (lowerInput.includes('safety') || lowerInput.includes('jsa')) {
      return 'I\'ve reviewed your safety records and found 3 pending JSA approvals and 1 active PTW. Your safety compliance score is 98%, which is excellent. However, I recommend updating the emergency response procedures for the new catalyst handling equipment. Shall I draft the updated procedures?';
    }
    
    if (lowerInput.includes('budget') || lowerInput.includes('cost')) {
      return 'Your current budget utilization is at 78% across all active projects. I\'ve identified potential cost savings of ₦2.5M through resource optimization and vendor negotiations. The main areas for improvement are equipment rental costs and material procurement. Would you like a detailed cost analysis report?';
    }
    
    if (lowerInput.includes('resource') || lowerInput.includes('team')) {
      return 'Your team utilization is at 85% capacity. John Smith and Sarah Davis are currently overallocated, while Mike Johnson has 20% availability. I recommend redistributing tasks to balance the workload. I can also suggest hiring additional certified technicians for the upcoming projects.';
    }
    
    return 'I understand you\'re asking about ' + input + '. Let me analyze your data and provide relevant insights. Based on your current operations, I can help you optimize workflows, ensure compliance, and improve project outcomes. What specific aspect would you like me to focus on?';
  };

  const generateSuggestions = (input: string): string[] => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('project')) {
      return [
        'Show project timeline analysis',
        'Generate project status report',
        'Identify project risks',
        'Optimize resource allocation'
      ];
    }
    
    if (lowerInput.includes('safety')) {
      return [
        'Review pending JSAs',
        'Check PTW compliance',
        'Generate safety report',
        'Update safety procedures'
      ];
    }
    
    return [
      'Analyze current performance',
      'Generate insights report',
      'Show recommendations',
      'Export analysis data'
    ];
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
    inputRef.current?.focus();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    // Voice input implementation would go here
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">AI Assistant</h1>
          <p className="text-gray-600 dark:text-gray-400">Intelligent insights and automated assistance</p>
        </div>
        <div className="flex items-center space-x-3">
          <div 
            className="px-4 py-2 rounded-xl text-white flex items-center space-x-2 shadow-lg"
            style={{ background: currentTheme.gradients.primary }}
          >
            <Bot className="h-4 w-4" />
            <span className="text-sm font-medium">AI Online</span>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* AI Capabilities Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <div className="morphism rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
              <Brain className="h-5 w-5 mr-2" style={{ color: currentTheme.colors.primary }} />
              AI Capabilities
            </h3>
            <div className="space-y-3">
              {aiCapabilities.map((capability) => {
                const Icon = capability.icon;
                return (
                  <button
                    key={capability.id}
                    onClick={() => setSelectedCapability(
                      selectedCapability === capability.id ? null : capability.id
                    )}
                    className={`w-full text-left p-3 rounded-xl transition-all duration-300 ${
                      selectedCapability === capability.id
                        ? 'text-white shadow-lg'
                        : 'glass hover:bg-white/20 dark:hover:bg-white/10'
                    }`}
                    style={selectedCapability === capability.id ? {
                      background: currentTheme.gradients.primary
                    } : {}}
                  >
                    <div className="flex items-start space-x-3">
                      <Icon className={`h-5 w-5 mt-0.5 ${
                        selectedCapability === capability.id 
                          ? 'text-white' 
                          : 'text-gray-600 dark:text-gray-400'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <h4 className={`font-medium text-sm ${
                          selectedCapability === capability.id 
                            ? 'text-white' 
                            : 'text-gray-900 dark:text-gray-100'
                        }`}>
                          {capability.title}
                        </h4>
                        <p className={`text-xs mt-1 ${
                          selectedCapability === capability.id 
                            ? 'text-white/80' 
                            : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          {capability.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Examples */}
          {selectedCapability && (
            <div className="morphism rounded-2xl p-6 shadow-xl">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Quick Examples</h4>
              <div className="space-y-2">
                {aiCapabilities
                  .find(c => c.id === selectedCapability)
                  ?.examples.map((example, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(example)}
                      className="w-full text-left text-sm p-2 glass rounded-lg hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 text-gray-700 dark:text-gray-300"
                    >
                      {example}
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-3 flex flex-col h-[calc(100vh-12rem)]">
          <div className="morphism rounded-2xl shadow-xl flex-1 flex flex-col overflow-hidden">
            {/* Chat Header */}
            <div className="p-6 border-b border-white/20 dark:border-gray-700/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                    style={{ background: currentTheme.gradients.primary }}
                  >
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">CMSL AI Assistant</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Always ready to help</p>
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                  <MoreVertical className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                    <div className={`p-4 rounded-2xl ${
                      message.type === 'user'
                        ? 'text-white shadow-lg'
                        : 'glass'
                    }`}
                    style={message.type === 'user' ? {
                      background: currentTheme.gradients.primary
                    } : {}}>
                      <p className={`text-sm ${
                        message.type === 'user' 
                          ? 'text-white' 
                          : 'text-gray-900 dark:text-gray-100'
                      }`}>
                        {message.content}
                      </p>
                    </div>
                    
                    {/* AI Suggestions */}
                    {message.type === 'ai' && message.suggestions && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {message.suggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="text-xs px-3 py-1 glass rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 text-gray-700 dark:text-gray-300"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                      {message.type === 'ai' && (
                        <div className="flex space-x-1">
                          <button className="p-1 text-gray-400 hover:text-green-500 transition-colors">
                            <ThumbsUp className="h-3 w-3" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-red-500 transition-colors">
                            <ThumbsDown className="h-3 w-3" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                            <Copy className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
                    message.type === 'user' ? 'order-1 mr-3' : 'order-2 ml-3'
                  }`}
                  style={{ 
                    background: message.type === 'user' 
                      ? currentTheme.gradients.secondary 
                      : currentTheme.gradients.primary 
                  }}>
                    {message.type === 'user' ? (
                      <span className="text-white text-xs font-medium">
                        {user?.firstName?.[0]}{user?.lastName?.[0]}
                      </span>
                    ) : (
                      <Bot className="h-4 w-4 text-white" />
                    )}
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
                      style={{ background: currentTheme.gradients.primary }}
                    >
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                    <div className="glass p-4 rounded-2xl">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-white/20 dark:border-gray-700/50">
              <div className="flex items-end space-x-3">
                <button className="p-3 glass rounded-xl hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300">
                  <Paperclip className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </button>
                
                <div className="flex-1 glass rounded-xl p-3">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me anything about your projects..."
                    className="w-full bg-transparent border-none outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  />
                </div>
                
                <button
                  onClick={toggleVoiceInput}
                  className={`p-3 rounded-xl transition-all duration-300 ${
                    isListening 
                      ? 'text-white shadow-lg' 
                      : 'glass hover:bg-white/20 dark:hover:bg-white/10'
                  }`}
                  style={isListening ? { background: currentTheme.colors.error } : {}}
                >
                  {isListening ? (
                    <MicOff className="h-5 w-5" />
                  ) : (
                    <Mic className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                  )}
                </button>
                
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="p-3 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ background: currentTheme.gradients.primary }}
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
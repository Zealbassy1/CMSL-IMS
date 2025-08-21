import React, { useState } from 'react';
import { Settings as SettingsIcon, DollarSign, Moon, Sun, Bell, Shield, User, Save, Palette, Check } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useCurrency } from '../../contexts/CurrencyContext';

export function Settings() {
  const { isDarkMode, toggleDarkMode, currentTheme, setTheme, themes } = useTheme();
  const { exchangeRate, setExchangeRate } = useCurrency();
  const [tempExchangeRate, setTempExchangeRate] = useState(exchangeRate.toString());
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false
  });

  const handleSaveExchangeRate = () => {
    const rate = parseFloat(tempExchangeRate);
    if (rate > 0) {
      setExchangeRate(rate);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage your application preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Theme Selection */}
        <div className="lg:col-span-2 morphism rounded-2xl p-6 shadow-xl">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-3 rounded-xl shadow-lg">
              <Palette className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Theme Selection</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {themes.map((theme) => (
              <div
                key={theme.id}
                onClick={() => setTheme(theme.id)}
                className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                  currentTheme.id === theme.id
                    ? 'border-blue-500 shadow-lg shadow-blue-500/25'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
                style={{
                  background: theme.gradients.card,
                  backdropFilter: 'blur(10px)',
                }}
              >
                {currentTheme.id === theme.id && (
                  <div className="absolute top-2 right-2 bg-blue-500 rounded-full p-1">
                    <Check className="h-3 w-3 text-white" />
                  </div>
                )}
                
                <div className="mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">{theme.name}</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{theme.description}</p>
                </div>
                
                {/* Theme Preview */}
                <div className="space-y-2">
                  <div className="flex space-x-1">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.colors.primary }}
                    />
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.colors.secondary }}
                    />
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.colors.accent }}
                    />
                  </div>
                  <div 
                    className="h-8 rounded-lg flex items-center justify-center text-xs font-medium text-white"
                    style={{ background: theme.gradients.primary }}
                  >
                    Preview
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
            <h3 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Current Theme: {currentTheme.name}</h3>
            <p className="text-sm text-blue-700 dark:text-blue-300">{currentTheme.description}</p>
          </div>
        </div>

        {/* Currency Settings */}
        <div className="morphism rounded-2xl p-6 shadow-xl">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-br from-green-500 to-green-600 p-3 rounded-xl shadow-lg">
              <DollarSign className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Currency Settings</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Exchange Rate (NGN to USD)
              </label>
              <div className="flex space-x-3">
                <input
                  type="number"
                  value={tempExchangeRate}
                  onChange={(e) => setTempExchangeRate(e.target.value)}
                  className="flex-1 px-3 py-2 glass rounded-xl focus:ring-2 focus:ring-blue-500/50 text-gray-900 dark:text-gray-100"
                  placeholder="1650"
                />
                <button
                  onClick={handleSaveExchangeRate}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>Save</span>
                </button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Current rate: ₦{exchangeRate} = $1 USD
              </p>
            </div>
            
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
              <h3 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Currency Display</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                All financial amounts are displayed in Nigerian Naira (NGN) with USD equivalent in parentheses.
              </p>
              <div className="mt-2 text-sm">
                <p className="text-blue-600 dark:text-blue-400">Example: ₦1,650,000 ($1,000)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="morphism rounded-2xl p-6 shadow-xl">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-xl shadow-lg">
              {isDarkMode ? <Moon className="h-5 w-5 text-white" /> : <Sun className="h-5 w-5 text-white" />}
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Appearance</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-gray-100">Dark Mode</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Toggle between light and dark themes</p>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${
                  isDarkMode ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                    isDarkMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Theme Preview</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white dark:bg-gray-900 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
                  <div className="h-2 bg-blue-500 rounded mb-2"></div>
                  <div className="h-1 bg-gray-300 dark:bg-gray-600 rounded mb-1"></div>
                  <div className="h-1 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-3 text-white">
                  <div className="h-2 bg-white/30 rounded mb-2"></div>
                  <div className="h-1 bg-white/20 rounded mb-1"></div>
                  <div className="h-1 bg-white/20 rounded w-3/4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="morphism rounded-2xl p-6 shadow-xl">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-3 rounded-xl shadow-lg">
              <Bell className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Notifications</h2>
          </div>
          
          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-gray-100 capitalize">{key} Notifications</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Receive notifications via {key}
                  </p>
                </div>
                <button
                  onClick={() => setNotifications(prev => ({ ...prev, [key]: !value }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${
                    value ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                      value ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Security Settings */}
        <div className="morphism rounded-2xl p-6 shadow-xl">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-br from-red-500 to-red-600 p-3 rounded-xl shadow-lg">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Security</h2>
          </div>
          
          <div className="space-y-4">
            <button className="w-full text-left p-4 glass rounded-xl hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center space-x-3">
                <User className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">Change Password</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Update your account password</p>
                </div>
              </div>
            </button>
            
            <button className="w-full text-left p-4 glass rounded-xl hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">Two-Factor Authentication</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Add an extra layer of security</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
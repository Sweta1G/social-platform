import React, { useState } from 'react';
import { Settings as SettingsIcon, Link, Shield, Bell, User, Key, Bot, PlayCircle } from 'lucide-react';
import { api } from '../utils/api';

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('accounts');
  const [automationTestResult, setAutomationTestResult] = useState<any>(null);
  const [testingAutomation, setTestingAutomation] = useState(false);

  const tabs = [
    { id: 'accounts', label: 'Connected Accounts', icon: Link },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'automation', label: 'Automation', icon: Bot },
  ];

  const connectedAccounts = [
    { platform: 'Twitter', username: '@yourhandle', connected: true, color: 'bg-blue-500' },
    { platform: 'LinkedIn', username: 'Your Name', connected: true, color: 'bg-blue-700' },
    { platform: 'Instagram', username: '@yourhandle', connected: false, color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <SettingsIcon className="w-8 h-8 mr-3 text-gray-600" />
          Settings
        </h1>
        <p className="text-gray-600 mt-1">Manage your account, connections, and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-3" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            {activeTab === 'accounts' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Connected Accounts</h3>
                <p className="text-gray-600 mb-6">Manage your social media account connections</p>
                
                <div className="space-y-4">
                  {connectedAccounts.map((account) => (
                    <div key={account.platform} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${account.color}`}>
                          <span className="text-white font-bold text-sm">
                            {account.platform.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{account.platform}</h4>
                          <p className="text-sm text-gray-600">{account.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        {account.connected ? (
                          <>
                            <span className="text-green-600 text-sm font-medium mr-3">Connected</span>
                            <button className="text-red-600 text-sm font-medium hover:text-red-700">
                              Disconnect
                            </button>
                          </>
                        ) : (
                          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                            Connect
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue="Demo User"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue="demo@example.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
                    <input
                      type="text"
                      placeholder="Your business name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>Technology</option>
                      <option>Healthcare</option>
                      <option>Finance</option>
                      <option>Education</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Preferences</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Post Published</h4>
                      <p className="text-sm text-gray-600">Get notified when posts are published</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Engagement Alerts</h4>
                      <p className="text-sm text-gray-600">Notifications for high engagement posts</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Weekly Reports</h4>
                      <p className="text-sm text-gray-600">Weekly performance summaries</p>
                    </div>
                    <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Settings</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Change Password</h4>
                    <div className="space-y-3">
                      <input
                        type="password"
                        placeholder="Current password"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="password"
                        placeholder="New password"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="password"
                        placeholder="Confirm new password"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Two-Factor Authentication</h4>
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="text-gray-900">Enable 2FA for added security</p>
                        <p className="text-sm text-gray-600">Protect your account with an additional verification step</p>
                      </div>
                      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                        Enable
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">API Configuration</h3>
                <p className="text-gray-600 mb-6">Configure API keys for social media platforms</p>
                
                <div className="space-y-6">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3">Twitter API</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">API Key</label>
                        <input
                          type="password"
                          placeholder="Enter Twitter API key"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">API Secret</label>
                        <input
                          type="password"
                          placeholder="Enter Twitter API secret"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3">LinkedIn API</h4>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Client ID</label>
                      <input
                        type="text"
                        placeholder="Enter LinkedIn Client ID"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'automation' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Media Automation</h3>
                
                <div className="space-y-6">
                  {/* Automation Status */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3">Automation Status</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Auto-posting</span>
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          Enabled
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Retry attempts</span>
                        <span className="text-sm text-gray-900">3</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Delay between posts</span>
                        <span className="text-sm text-gray-900">5 seconds</span>
                      </div>
                    </div>
                  </div>

                  {/* Test Automation */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3">Test Automation</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Test the social media automation system with a demo post.
                    </p>
                    
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={async () => {
                          setTestingAutomation(true);
                          setAutomationTestResult(null);
                          
                          try {
                            const testData = {
                              content: '🚀 Testing our AI-powered social media automation! This post was generated and scheduled automatically using advanced API interception techniques. #AI #SocialMedia #Automation #Demo',
                              platforms: ['twitter', 'linkedin', 'instagram']
                            };
                            
                            const response = await fetch('/api/automation/demo-post', {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${localStorage.getItem('token') || 'demo-token'}`
                              },
                              body: JSON.stringify(testData)
                            });
                            
                            const result = await response.json();
                            setAutomationTestResult(result);
                          } catch (error) {
                            setAutomationTestResult({
                              success: false,
                              error: 'Failed to connect to automation service'
                            });
                          } finally {
                            setTestingAutomation(false);
                          }
                        }}
                        disabled={testingAutomation}
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <PlayCircle className="w-4 h-4 mr-2" />
                        {testingAutomation ? 'Testing...' : 'Run Demo Automation'}
                      </button>
                    </div>

                    {/* Test Results */}
                    {automationTestResult && (
                      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                        <h5 className="font-medium text-gray-900 mb-3">Test Results:</h5>
                        
                        {automationTestResult.success ? (
                          <div>
                            <div className="flex items-center mb-3">
                              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                              <span className="text-sm text-green-700 font-medium">
                                {automationTestResult.message}
                              </span>
                            </div>
                            
                            {automationTestResult.data?.results && (
                              <div className="space-y-2">
                                {automationTestResult.data.results.map((result: any, index: number) => (
                                  <div key={index} className="flex items-center justify-between text-sm">
                                    <span className="capitalize">{result.platform}:</span>
                                    <span className={`font-medium ${result.success ? 'text-green-600' : 'text-red-600'}`}>
                                      {result.success ? '✅ Success' : '❌ Failed'}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center">
                            <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                            <span className="text-sm text-red-700 font-medium">
                              {automationTestResult.error || 'Test failed'}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Automation Logs */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-3">Recent Automation Activity</h4>
                    <div className="text-sm text-gray-500">
                      No recent automation activity to display.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="flex justify-end mt-6 pt-6 border-t border-gray-200">
              <button className="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
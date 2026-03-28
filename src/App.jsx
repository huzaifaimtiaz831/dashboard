import { useState } from 'react';

// --- Tab Content Components ---
const Profile = () => (
  <div className="space-y-4 animate-fade-in">
    <h2 className="text-2xl font-semibold text-blue-400">Profile Information</h2>
    <div className="flex items-center space-x-4">
      <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-xl font-bold">
        JD
      </div>
      <div>
        <p className="text-lg font-medium text-slate-200">John Doe</p>
        <p className="text-sm text-slate-400">Software Engineer</p>
      </div>
    </div>
    <p className="text-slate-400 mt-4 leading-relaxed">
      Welcome to your profile. Keep your information up to date to get the most out of your dashboard.
    </p>
  </div>
);

const Settings = () => (
  <div className="space-y-4 animate-fade-in">
    <h2 className="text-2xl font-semibold text-blue-400">Preferences</h2>
    <div className="space-y-3 mt-4">
      <label className="flex items-center space-x-3 cursor-pointer">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500 bg-slate-800 border-slate-600" defaultChecked />
        <span className="text-slate-300">Enable Email Notifications</span>
      </label>
      <label className="flex items-center space-x-3 cursor-pointer">
        <input type="checkbox" className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500 bg-slate-800 border-slate-600" />
        <span className="text-slate-300">Enable Two-Factor Authentication</span>
      </label>
    </div>
  </div>
);

const Orders = () => (
  <div className="space-y-4 animate-fade-in">
    <h2 className="text-2xl font-semibold text-blue-400">Recent Orders</h2>
    <div className="overflow-hidden rounded-lg border border-slate-800 bg-slate-900/50 mt-4">
      <table className="min-w-full text-left text-sm whitespace-nowrap">
        <thead className="bg-slate-800/50">
          <tr>
            <th className="px-6 py-3 font-medium text-slate-300">Order ID</th>
            <th className="px-6 py-3 font-medium text-slate-300">Date</th>
            <th className="px-6 py-3 font-medium text-slate-300">Status</th>
            <th className="px-6 py-3 font-medium text-slate-300">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          <tr className="hover:bg-slate-800/25 transition-colors">
            <td className="px-6 py-4 text-blue-400">#ORD-001</td>
            <td className="px-6 py-4 text-slate-400">Oct 24, 2023</td>
            <td className="px-6 py-4"><span className="bg-green-500/10 text-green-400 px-2 py-1 rounded-full text-xs border border-green-500/20">Delivered</span></td>
            <td className="px-6 py-4 text-slate-300">$129.00</td>
          </tr>
          <tr className="hover:bg-slate-800/25 transition-colors">
            <td className="px-6 py-4 text-blue-400">#ORD-002</td>
            <td className="px-6 py-4 text-slate-400">Oct 21, 2023</td>
            <td className="px-6 py-4"><span className="bg-blue-500/10 text-blue-400 px-2 py-1 rounded-full text-xs border border-blue-500/20">Processing</span></td>
            <td className="px-6 py-4 text-slate-300">$49.50</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

// --- Main App Component ---
export default function App() {
  // State to track the active tab
  const [activeTab, setActiveTab] = useState('Profile');

  // Array of tabs for easy rendering
  const tabs = ['Profile', 'Settings', 'Orders'];

  // Function to render the correct content based on state
  const renderContent = () => {
    switch (activeTab) {
      case 'Profile':
        return <Profile />;
      case 'Settings':
        return <Settings />;
      case 'Orders':
        return <Orders />;
      default:
        return <Profile />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      {/* Dashboard Container */}
      <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Header / Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-900/80 px-4 pt-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium text-sm transition-all duration-300 relative ${
                activeTab === tab
                  ? 'text-blue-400'
                  : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50 rounded-t-lg'
              }`}
            >
              {tab}
              {/* Active Tab Indicator (Bottom border line) */}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-t-md"></span>
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="p-8 min-h-[300px]">
          {renderContent()}
        </div>
        
      </div>
    </div>
  );
}
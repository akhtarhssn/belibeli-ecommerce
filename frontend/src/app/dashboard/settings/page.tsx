'use client';

import { useState } from 'react';
import { 
  Settings as SettingsIcon, Bell, CreditCard, Globe, FileText, User
} from 'lucide-react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('Notification');

  const tabs = ['General', 'Notification', 'Transaction Report', 'Payment', 'Language'];

  return (
    <div className="max-w-[1400px] mx-auto pb-10">
      <DashboardHeader title="Settings" />

      {/* Settings Header */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6">
           <SettingsIcon size={20} className="text-gray-900" /> Setting
        </h2>
        
        {/* Tabs */}
        <div className="flex items-center bg-[#f4f4f5] p-1.5 rounded-full w-full max-w-4xl">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-6 rounded-full text-sm font-bold transition-all ${
                activeTab === tab 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-4xl">
        {activeTab === 'Notification' && <NotificationTab />}
        {activeTab === 'General' && <GeneralTab />}
        {activeTab === 'Transaction Report' && <TransactionReportTab />}
        {activeTab === 'Payment' && <PaymentTab />}
        {activeTab === 'Language' && <LanguageTab />}
      </div>
    </div>
  );
}

function NotificationTab() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-1">Notification</h3>
        <p className="text-sm text-gray-500 font-medium">Get notification what's happening right now, you can turn off at any time</p>
      </div>

      {/* Email Notification Card */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm mb-6">
        <div className="mb-6">
          <h4 className="text-base font-bold text-gray-900 mb-1">Email Notification</h4>
          <p className="text-sm text-gray-500 font-medium mb-4">Substance can send you email notification for any new direct messages.</p>
          <div className="flex items-center gap-3">
            {/* Toggle Switch (On) */}
            <div className="w-11 h-6 bg-gray-900 rounded-full flex items-center px-1 cursor-pointer transition-colors">
              <div className="w-4 h-4 bg-white rounded-full translate-x-5 transition-transform shadow-sm"></div>
            </div>
            <span className="text-sm font-bold text-gray-900">On</span>
          </div>
        </div>

        <div className="space-y-6 pt-6 border-t border-gray-50">
          <CheckboxItem 
            title="News and Update Setting"
            desc="The latest news about the latest, new leads, or significant changes in sales and marketing metrics."
            checked={true}
          />
          <CheckboxItem 
            title="Notification Channels"
            desc="Choose preferred notification channels, including email, SMS, mobile app, or desktop notifications, to receive updates conveniently across different platforms."
            checked={false}
          />
          <CheckboxItem 
            title="Feedback Notifications"
            desc="Receive notifications for customer feedback, reviews, or surveys to promptly address customer concerns, identify improvement opportunities, and maintain a positive brand reputation."
            checked={true}
          />
        </div>
      </div>

      {/* More Activity Card */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="mb-6">
          <h4 className="text-base font-bold text-gray-900 mb-1">More Activity</h4>
          <p className="text-sm text-gray-500 font-medium mb-4">Substance can send you email notification for any new direct messages.</p>
          <div className="flex items-center gap-3">
            {/* Toggle Switch (On) */}
            <div className="w-11 h-6 bg-gray-900 rounded-full flex items-center px-1 cursor-pointer transition-colors">
              <div className="w-4 h-4 bg-white rounded-full translate-x-5 transition-transform shadow-sm"></div>
            </div>
            <span className="text-sm font-bold text-gray-900">On</span>
          </div>
        </div>

        <div className="space-y-6 pt-6 border-t border-gray-50">
          <CheckboxItem 
            title="Integration Alerts"
            desc="Configure integration alerts with other tools or platforms used by the sales and marketing team, such as CRM systems, marketing automation platforms, or analytics tools, to receive cross-platform notifications."
            checked={true}
          />
        </div>
      </div>
    </div>
  );
}

function CheckboxItem({ title, desc, checked }: { title: string, desc: string, checked: boolean }) {
  const [isChecked, setIsChecked] = useState(checked);
  
  return (
    <div className="flex items-start gap-4 cursor-pointer group" onClick={() => setIsChecked(!isChecked)}>
      <div className={`mt-1 w-5 h-5 rounded flex items-center justify-center border transition-colors ${
        isChecked ? 'bg-gray-900 border-gray-900 text-white' : 'border-gray-300 bg-white group-hover:border-gray-400'
      }`}>
        {isChecked && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        )}
      </div>
      <div>
        <p className="text-sm font-bold text-gray-900 mb-1">{title}</p>
        <p className="text-[13px] text-gray-500 font-medium leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function GeneralTab() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
        <User size={20} className="text-gray-400" /> Profile Details
      </h3>
      
      <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-50">
        <div className="w-20 h-20 rounded-full bg-gray-100 border border-gray-200 overflow-hidden">
          <img src="https://i.pravatar.cc/150?u=kamisato" alt="Avatar" className="w-full h-full object-cover" />
        </div>
        <div>
          <button className="px-4 py-2 bg-gray-900 text-white text-sm font-bold rounded-xl hover:bg-gray-800 transition-colors mb-2">Change Avatar</button>
          <p className="text-xs text-gray-400 font-medium">JPG, GIF or PNG. Max size of 800K</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">First Name</label>
          <input type="text" defaultValue="Kamisato" className="w-full px-4 py-3 bg-[#f4f4f5] border-none rounded-xl text-sm focus:ring-2 focus:ring-gray-900 transition-all" />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Last Name</label>
          <input type="text" defaultValue="Aya" className="w-full px-4 py-3 bg-[#f4f4f5] border-none rounded-xl text-sm focus:ring-2 focus:ring-gray-900 transition-all" />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-bold text-gray-900 mb-2">Email Address</label>
          <input type="email" defaultValue="ayaka_@gmail.com" className="w-full px-4 py-3 bg-[#f4f4f5] border-none rounded-xl text-sm focus:ring-2 focus:ring-gray-900 transition-all" />
        </div>
      </div>
      <div className="flex justify-end">
        <button className="px-6 py-2.5 bg-gray-900 text-white font-bold rounded-xl text-sm hover:bg-gray-800 transition-colors">Save Changes</button>
      </div>
    </div>
  );
}

function TransactionReportTab() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
        <FileText size={20} className="text-gray-400" /> Export Preferences
      </h3>
      <p className="text-sm text-gray-500 font-medium mb-6">Choose how and when you want to receive your transaction reports.</p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Frequency</label>
          <select className="w-full px-4 py-3 bg-[#f4f4f5] border-none rounded-xl text-sm focus:ring-2 focus:ring-gray-900 transition-all appearance-none cursor-pointer">
            <option>Daily</option>
            <option>Weekly</option>
            <option selected>Monthly</option>
            <option>Quarterly</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Format</label>
          <select className="w-full px-4 py-3 bg-[#f4f4f5] border-none rounded-xl text-sm focus:ring-2 focus:ring-gray-900 transition-all appearance-none cursor-pointer">
            <option>PDF Document (.pdf)</option>
            <option selected>CSV File (.csv)</option>
            <option>Excel Spreadsheet (.xlsx)</option>
          </select>
        </div>
        <div className="pt-4 flex justify-end">
          <button className="px-6 py-2.5 bg-gray-900 text-white font-bold rounded-xl text-sm hover:bg-gray-800 transition-colors">Update Preferences</button>
        </div>
      </div>
    </div>
  );
}

function PaymentTab() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
        <CreditCard size={20} className="text-gray-400" /> Payment Methods
      </h3>
      
      <div className="space-y-4 mb-6">
        <div className="p-4 border border-gray-200 rounded-2xl flex items-center justify-between group hover:border-gray-900 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 bg-gray-100 rounded flex items-center justify-center font-black text-gray-900 text-xs tracking-tighter">VISA</div>
            <div>
              <p className="text-sm font-bold text-gray-900">Visa ending in 4242</p>
              <p className="text-xs text-gray-500 font-medium">Expires 12/26</p>
            </div>
          </div>
          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-[10px] font-bold">Default</span>
        </div>
        <div className="p-4 border border-gray-200 rounded-2xl flex items-center justify-between group hover:border-gray-900 transition-colors cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 bg-gray-100 rounded flex items-center justify-center font-black text-gray-900 text-xs tracking-tighter">MC</div>
            <div>
              <p className="text-sm font-bold text-gray-900">Mastercard ending in 8899</p>
              <p className="text-xs text-gray-500 font-medium">Expires 08/25</p>
            </div>
          </div>
        </div>
      </div>

      <button className="w-full py-3 border-2 border-dashed border-gray-200 text-gray-500 font-bold rounded-2xl hover:border-gray-900 hover:text-gray-900 transition-colors flex items-center justify-center gap-2">
        <span className="text-xl leading-none">+</span> Add New Payment Method
      </button>
    </div>
  );
}

function LanguageTab() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Globe size={20} className="text-gray-400" /> Region & Language
      </h3>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Display Language</label>
          <select className="w-full px-4 py-3 bg-[#f4f4f5] border-none rounded-xl text-sm focus:ring-2 focus:ring-gray-900 transition-all appearance-none cursor-pointer">
            <option selected>English (US)</option>
            <option>English (UK)</option>
            <option>Indonesian (ID)</option>
            <option>Spanish (ES)</option>
          </select>
          <p className="text-xs text-gray-500 font-medium mt-2">This will change the language of all interface elements.</p>
        </div>
        
        <div>
          <label className="block text-sm font-bold text-gray-900 mb-2">Timezone</label>
          <select className="w-full px-4 py-3 bg-[#f4f4f5] border-none rounded-xl text-sm focus:ring-2 focus:ring-gray-900 transition-all appearance-none cursor-pointer">
            <option selected>Pacific Time (PT)</option>
            <option>Eastern Time (ET)</option>
            <option>Central European Time (CET)</option>
            <option>Western Indonesia Time (WIB)</option>
          </select>
        </div>

        <div className="pt-4 flex justify-end">
          <button className="px-6 py-2.5 bg-gray-900 text-white font-bold rounded-xl text-sm hover:bg-gray-800 transition-colors">Save Settings</button>
        </div>
      </div>
    </div>
  );
}

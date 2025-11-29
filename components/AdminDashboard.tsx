import React, { useState } from 'react';
import { 
  Users, 
  Activity, 
  Server, 
  Database, 
  ArrowLeft, 
  TrendingUp, 
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  Check,
  X,
  XCircle,
  MoreHorizontal
} from 'lucide-react';
import { Button } from './Button';

interface AdminDashboardProps {
  onBack: () => void;
}

interface Job {
  id: string;
  dealer: string;
  scenario: string;
  status: 'completed' | 'processing' | 'failed' | 'pending_review' | 'approved' | 'rejected';
  time: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const [jobs, setJobs] = useState<Job[]>([
    { id: 'JOB-9924', dealer: 'Porsche Centre Downtown', scenario: 'Alpine Pass', status: 'pending_review', time: 'Just now' },
    { id: 'JOB-9923', dealer: 'Ferrari of Austin', scenario: 'Studio Grey', status: 'pending_review', time: '5 mins ago' },
    { id: 'JOB-9921', dealer: 'Beverly Hills Luxury', scenario: 'Luxury Showroom', status: 'approved', time: '12 mins ago' },
    { id: 'JOB-9920', dealer: 'Miami Imports', scenario: 'Coastal Sunset', status: 'processing', time: '15 mins ago' },
    { id: 'JOB-9919', dealer: 'AutoNation TX', scenario: 'City Night', status: 'completed', time: '22 mins ago' },
    { id: 'JOB-9918', dealer: 'Seattle Ford', scenario: 'Scenic Route', status: 'failed', time: '45 mins ago' },
  ]);

  const handleApprove = (id: string) => {
    setJobs(prev => prev.map(job => 
      job.id === id ? { ...job, status: 'approved' } : job
    ));
  };

  const handleReject = (id: string) => {
    setJobs(prev => prev.map(job => 
      job.id === id ? { ...job, status: 'rejected' } : job
    ));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button 
            onClick={onBack}
            className="flex items-center text-slate-500 hover:text-brand-600 transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Studio
          </button>
          <h1 className="text-2xl font-bold text-slate-900">System Administration</h1>
          <p className="text-slate-500">Monitor usage, system health, and approve content.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-white">
            <Download className="w-4 h-4 mr-2" />
            Export Logs
          </Button>
          <Button>
            <Activity className="w-4 h-4 mr-2" />
            Live Monitor
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard 
          title="Total Generations" 
          value="12,543" 
          change="+12.5%" 
          icon={<Database className="w-5 h-5 text-brand-600" />} 
        />
        <StatsCard 
          title="Pending Reviews" 
          value="24" 
          change="+8" 
          isGood={false} // Orange/Warning color implies work to do
          icon={<Clock className="w-5 h-5 text-orange-600" />} 
        />
        <StatsCard 
          title="API Latency" 
          value="854ms" 
          change="-12ms" 
          isGood={true}
          icon={<Activity className="w-5 h-5 text-emerald-600" />} 
        />
        <StatsCard 
          title="Error Rate" 
          value="0.4%" 
          change="+0.1%" 
          isGood={false}
          icon={<AlertCircle className="w-5 h-5 text-red-600" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content Area - Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-semibold text-slate-900">Generation Queue</h3>
            <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium">Live Updates</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3 font-medium">Job ID</th>
                  <th className="px-6 py-3 font-medium">Dealer</th>
                  <th className="px-6 py-3 font-medium">Scenario</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {jobs.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-slate-600">{row.id}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{row.dealer}</td>
                    <td className="px-6 py-4 text-slate-600">{row.scenario}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      {row.status === 'pending_review' ? (
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => handleApprove(row.id)}
                            className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
                            title="Approve"
                          >
                            <Check className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleReject(row.id)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Reject"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-slate-400">
                          <MoreHorizontal className="w-5 h-5 ml-auto" />
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar - System Health */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center">
              <Server className="w-4 h-4 mr-2 text-slate-400" />
              System Status
            </h3>
            <div className="space-y-4">
              <HealthItem label="Gemini API (2.5 Flash)" status="operational" />
              <HealthItem label="Image Processing" status="operational" />
              <HealthItem label="Storage (GCS)" status="operational" />
              <HealthItem label="Auth Service" status="degraded" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl shadow-lg p-6 text-white">
            <h3 className="font-semibold mb-2">Maintenance Window</h3>
            <p className="text-slate-300 text-sm mb-4">
              Scheduled system update for Nano Banana model optimization.
            </p>
            <div className="flex items-center text-sm bg-white/10 p-3 rounded-lg">
              <Clock className="w-4 h-4 mr-2 text-brand-300" />
              <span>Tonight, 02:00 UTC</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatsCard = ({ title, value, change, icon, isGood = true }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
      <div className={`flex items-center text-xs font-semibold ${isGood ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'} px-2 py-1 rounded-full`}>
        {isGood ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingUp className="w-3 h-3 mr-1 rotate-180" />}
        {change}
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    approved: 'bg-emerald-100 text-emerald-700',
    completed: 'bg-emerald-100 text-emerald-700', // Legacy support
    processing: 'bg-blue-100 text-blue-700',
    failed: 'bg-red-100 text-red-700',
    rejected: 'bg-red-100 text-red-700',
    pending_review: 'bg-amber-100 text-amber-700',
  };
  
  const icons: Record<string, React.ReactNode> = {
    approved: <CheckCircle2 className="w-3 h-3 mr-1" />,
    completed: <CheckCircle2 className="w-3 h-3 mr-1" />,
    processing: <Activity className="w-3 h-3 mr-1 animate-spin" />,
    failed: <AlertCircle className="w-3 h-3 mr-1" />,
    rejected: <XCircle className="w-3 h-3 mr-1" />,
    pending_review: <Clock className="w-3 h-3 mr-1" />,
  };

  const label = status.replace('_', ' ');

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${styles[status] || 'bg-slate-100 text-slate-700'}`}>
      {icons[status]}
      {label}
    </span>
  );
};

const HealthItem = ({ label, status }: { label: string, status: 'operational' | 'degraded' | 'down' }) => {
  const colors = {
    operational: 'bg-emerald-500',
    degraded: 'bg-orange-500',
    down: 'bg-red-500',
  };

  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-600">{label}</span>
      <div className="flex items-center">
        <span className={`w-2 h-2 rounded-full mr-2 ${colors[status]}`}></span>
        <span className="capitalize text-slate-900 font-medium">{status}</span>
      </div>
    </div>
  );
};

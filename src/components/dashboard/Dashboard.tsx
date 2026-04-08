import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Calendar, 
  Award, 
  Clock, 
  ChevronRight, 
  Download,
  Activity,
  User,
  Music,
  Star
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Mon', progress: 40, accuracy: 65 },
  { name: 'Tue', progress: 45, accuracy: 68 },
  { name: 'Wed', progress: 60, accuracy: 75 },
  { name: 'Thu', progress: 55, accuracy: 72 },
  { name: 'Fri', progress: 75, accuracy: 85 },
  { name: 'Sat', progress: 85, accuracy: 90 },
  { name: 'Sun', progress: 90, accuracy: 95 },
];

export default function Dashboard() {
  const [stats, setStats] = React.useState<any>(null);

  React.useEffect(() => {
    fetch('/api/user/progress')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error("Failed to fetch dashboard data", err));
  }, []);

  if (!stats) return <div className="min-h-screen flex items-center justify-center font-heading font-bold text-slate-400">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-heading font-extrabold text-slate-900 mb-2">Therapy Dashboard</h1>
            <p className="text-slate-500">Monitoring progress for <span className="font-bold text-slate-800">Leo's Journey</span></p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-colors">
              <Download size={18} />
              <span>Export Report</span>
            </button>
            <button className="px-6 py-3 bg-coral text-white rounded-xl font-bold jelly-button shadow-lg shadow-coral/20">
              Set New Goals
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Active Streak", value: `${stats.streak} Days`, icon: Activity, color: "text-coral", bg: "bg-coral/10" },
            { label: "Words Mastered", value: "142", icon: Award, color: "text-sky", bg: "bg-sky/10" },
            { label: "Practice Time", value: "8.5 hrs", icon: Clock, color: "text-yellow", bg: "bg-yellow/10" },
            { label: "Avg. Accuracy", value: `${stats.accuracy}%`, icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-50" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100"
            >
              <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4`}>
                <stat.icon size={24} />
              </div>
              <div className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">{stat.label}</div>
              <div className="text-2xl font-heading font-black text-slate-800">{stat.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-heading font-bold text-slate-800">Phonological Awareness Progress</h3>
              <select className="bg-slate-50 border-none rounded-lg text-sm font-bold text-slate-500 px-4 py-2 focus:ring-0">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.history}>
                  <defs>
                    <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#38BDF8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="progress" stroke="#38BDF8" strokeWidth={4} fillOpacity={1} fill="url(#colorProgress)" />
                  <Area type="monotone" dataKey="accuracy" stroke="#FB7185" strokeWidth={4} fill="transparent" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100"
          >
            <h3 className="text-xl font-heading font-bold text-slate-800 mb-6">Recent Achievements</h3>
            <div className="space-y-6">
              {[
                { title: "Rhythm Master", date: "2 hours ago", icon: Music, color: "bg-coral" },
                { title: "Perfect 10 Streak", date: "Yesterday", icon: Star, color: "bg-yellow" },
                { title: "First Word Built", date: "2 days ago", icon: Award, color: "bg-sky" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`${item.color} w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                    <item.icon size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-slate-800">{item.title}</div>
                    <div className="text-xs text-slate-400">{item.date}</div>
                  </div>
                  <ChevronRight size={16} className="text-slate-300" />
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-4 bg-slate-50 text-slate-600 rounded-2xl font-bold hover:bg-slate-100 transition-colors">
              View All Badges
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Calendar, 
  BarChart3, 
  Shield, 
  Smartphone, 
  MapPin, 
  Fingerprint, 
  Bell, 
  Download, 
  Trophy, 
  Target, 
  TrendingUp,
  Clock,
  Book,
  Award,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Settings,
  LogOut,
  Home,
  GraduationCap,
  UserCheck,
  Brain
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

const SmartAttendanceSystem = () => {
  const [currentUser, setCurrentUser] = useState('student');
  const [selectedTab, setSelectedTab] = useState('dashboard');
  const [notifications, setNotifications] = useState(3);

  // Sample data for charts
  const attendanceData = [
    { month: 'Jan', attendance: 85, target: 75 },
    { month: 'Feb', attendance: 88, target: 75 },
    { month: 'Mar', attendance: 72, target: 75 },
    { month: 'Apr', attendance: 91, target: 75 },
    { month: 'May', attendance: 89, target: 75 },
    { month: 'Jun', attendance: 94, target: 75 }
  ];

  const subjectData = [
    { subject: 'Math', attendance: 92, color: '#8B5CF6' },
    { subject: 'Physics', attendance: 87, color: '#10B981' },
    { subject: 'Chemistry', attendance: 78, color: '#F59E0B' },
    { subject: 'Biology', attendance: 95, color: '#EF4444' },
    { subject: 'English', attendance: 89, color: '#3B82F6' }
  ];

  const heatmapData = [
    { day: 'Mon', hour: '9', value: 95 },
    { day: 'Mon', hour: '10', value: 87 },
    { day: 'Mon', hour: '11', value: 92 },
    { day: 'Tue', hour: '9', value: 89 },
    { day: 'Tue', hour: '10', value: 94 },
    { day: 'Tue', hour: '11', value: 88 },
    { day: 'Wed', hour: '9', value: 91 },
    { day: 'Wed', hour: '10', value: 85 },
    { day: 'Wed', hour: '11', value: 90 }
  ];

  const badges = [
    { name: 'Perfect Week', icon: '🏆', earned: true, description: '7 days straight' },
    { name: 'Early Bird', icon: '🌅', earned: true, description: 'Never late' },
    { name: 'Consistency King', icon: '👑', earned: false, description: '30 days >90%' },
    { name: 'Subject Master', icon: '📚', earned: true, description: 'All subjects >85%' }
  ];

  const roleConfig = {
    student: {
      name: 'Alex Johnson',
      role: 'Student',
      class: 'Grade 12-A',
      avatar: '👨‍🎓',
      stats: { attendance: '89%', streak: '5 days', rank: '#12' }
    },
    teacher: {
      name: 'Sarah Williams',
      role: 'Teacher',
      department: 'Mathematics',
      avatar: '👩‍🏫',
      stats: { classes: '24/26', students: '156', avg: '87%' }
    },
    hod: {
      name: 'Dr. Michael Chen',
      role: 'Head of Department',
      department: 'Science',
      avatar: '👨‍💼',
      stats: { departments: '3', teachers: '18', overall: '91%' }
    },
    admin: {
      name: 'Jennifer Davis',
      role: 'Administrator',
      system: 'School Management',
      avatar: '👩‍💻',
      stats: { users: '1,247', uptime: '99.9%', alerts: '2' }
    }
  };

  const user = roleConfig[currentUser];

  const SecurityFeatures = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:scale-105 transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Fingerprint className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Biometric Auth</h3>
            <p className="text-gray-400 text-sm">Face + Fingerprint</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-green-400 text-sm">Active & Secure</span>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:scale-105 transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Geo-Fencing</h3>
            <p className="text-gray-400 text-sm">GPS Verification</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-green-400 text-sm">Location Verified</span>
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:scale-105 transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Data Security</h3>
            <p className="text-gray-400 text-sm">E2E Encrypted</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-green-400 text-sm">GDPR Compliant</span>
        </div>
      </div>
    </div>
  );

  const GamificationPanel = () => (
    <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-6">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Trophy className="w-6 h-6 text-yellow-400" />
        Achievement Center
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {badges.map((badge, index) => (
          <div key={index} className={`p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
            badge.earned 
              ? 'border-yellow-400/50 bg-yellow-400/10' 
              : 'border-gray-600/50 bg-gray-700/10'
          }`}>
            <div className="text-2xl mb-2">{badge.icon}</div>
            <h4 className={`font-semibold text-sm ${badge.earned ? 'text-yellow-400' : 'text-gray-400'}`}>
              {badge.name}
            </h4>
            <p className="text-xs text-gray-500">{badge.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-4 border border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-white font-semibold">Attendance Goal</h4>
            <p className="text-gray-300 text-sm">You need 3 more classes to reach 75%</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-400">72%</div>
            <div className="w-20 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const SmartAnalytics = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-400" />
          Attendance Trends
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={attendanceData}>
            <defs>
              <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151', 
                borderRadius: '8px',
                color: '#F9FAFB'
              }} 
            />
            <Area type="monotone" dataKey="attendance" stroke="#8B5CF6" fillOpacity={1} fill="url(#colorAttendance)" strokeWidth={2} />
            <Line type="monotone" dataKey="target" stroke="#EF4444" strokeDasharray="5 5" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-400" />
          Subject Performance
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={subjectData}>
            <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151', 
                borderRadius: '8px',
                color: '#F9FAFB'
              }} 
            />
            <Bar dataKey="attendance" fill="#3B82F6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  const Sidebar = () => (
    <div className="w-64 bg-gradient-to-b from-gray-900/90 to-black/90 backdrop-blur-xl border-r border-white/10 h-screen fixed left-0 top-0 z-50">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">SmartAttend</h1>
            <p className="text-xs text-gray-400">AI-Powered System</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-white/10 to-transparent rounded-xl border border-white/10">
            <div className="text-2xl">{user.avatar}</div>
            <div>
              <div className="text-white font-semibold text-sm">{user.name}</div>
              <div className="text-gray-400 text-xs">{user.role}</div>
            </div>
          </div>
        </div>

        <nav className="space-y-2">
          {[
            { id: 'dashboard', icon: Home, label: 'Dashboard' },
            { id: 'attendance', icon: UserCheck, label: 'Attendance' },
            { id: 'analytics', icon: BarChart3, label: 'Analytics' },
            { id: 'timetable', icon: Calendar, label: 'Timetable' },
            { id: 'achievements', icon: Trophy, label: 'Achievements' },
            { id: 'notifications', icon: Bell, label: 'Notifications' },
            { id: 'settings', icon: Settings, label: 'Settings' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                selectedTab === item.id 
                  ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-white' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
              {item.id === 'notifications' && notifications > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex gap-2 mb-4">
            {['student', 'teacher', 'hod', 'admin'].map((role) => (
              <button
                key={role}
                onClick={() => setCurrentUser(role)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  currentUser === role 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            ))}
          </div>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-red-500/10 rounded-xl transition-all duration-200">
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );

  const MainContent = () => (
    <div className="ml-64 min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-black">
      <header className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-xl border-b border-white/10 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Welcome back, {user.name.split(' ')[0]}! 👋</h2>
            <p className="text-gray-400">Here's your attendance overview for today</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-green-500/20 px-4 py-2 rounded-full border border-green-500/30">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">Online & Synced</span>
            </div>
            <button className="relative p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all">
              <Bell className="w-5 h-5 text-white" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="p-6">
        <SecurityFeatures />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {Object.entries(user.stats).map(([key, value], index) => (
            <div key={key} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:scale-105 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-gray-400 uppercase tracking-wider">{key}</div>
                <div className={`p-2 rounded-lg ${
                  index === 0 ? 'bg-blue-500/20 text-blue-400' :
                  index === 1 ? 'bg-green-500/20 text-green-400' :
                  'bg-purple-500/20 text-purple-400'
                }`}>
                  {index === 0 ? <BarChart3 className="w-4 h-4" /> :
                   index === 1 ? <Target className="w-4 h-4" /> :
                   <Trophy className="w-4 h-4" />}
                </div>
              </div>
              <div className="text-2xl font-bold text-white">{value}</div>
            </div>
          ))}
        </div>

        <GamificationPanel />
        <SmartAnalytics />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-orange-400" />
              Today's Schedule
            </h3>
            <div className="space-y-3">
              {[
                { time: '09:00', subject: 'Mathematics', status: 'present', room: 'Room 301' },
                { time: '10:00', subject: 'Physics', status: 'present', room: 'Lab 2' },
                { time: '11:00', subject: 'Chemistry', status: 'upcoming', room: 'Lab 1' },
                { time: '12:00', subject: 'Biology', status: 'upcoming', room: 'Room 205' }
              ].map((class_, index) => (
                <div key={index} className="flex items-center gap-4 p-3 bg-white/5 rounded-xl border border-white/10">
                  <div className="text-sm font-mono text-gray-400">{class_.time}</div>
                  <div className="flex-1">
                    <div className="text-white font-medium">{class_.subject}</div>
                    <div className="text-gray-400 text-sm">{class_.room}</div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    class_.status === 'present' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'
                  }`}>
                    {class_.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              Predictive Alerts
            </h3>
            <div className="space-y-3">
              {[
                { type: 'warning', message: 'Chemistry attendance dropping below 75%', action: 'Review' },
                { type: 'info', message: '3 more classes needed for monthly goal', action: 'Track' },
                { type: 'success', message: 'Perfect attendance streak: 5 days', action: 'Continue' }
              ].map((alert, index) => (
                <div key={index} className={`p-4 rounded-xl border ${
                  alert.type === 'warning' ? 'border-red-500/30 bg-red-500/10' :
                  alert.type === 'info' ? 'border-blue-500/30 bg-blue-500/10' :
                  'border-green-500/30 bg-green-500/10'
                }`}>
                  <div className={`text-sm font-medium mb-1 ${
                    alert.type === 'warning' ? 'text-red-400' :
                    alert.type === 'info' ? 'text-blue-400' :
                    'text-green-400'
                  }`}>
                    {alert.message}
                  </div>
                  <button className={`text-xs px-2 py-1 rounded ${
                    alert.type === 'warning' ? 'bg-red-500/20 text-red-400' :
                    alert.type === 'info' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {alert.action}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Download className="w-5 h-5 text-purple-400" />
              Quick Actions
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Export Report', icon: Download, color: 'blue' },
              { label: 'Parent Portal', icon: Users, color: 'green' },
              { label: 'ERP Sync', icon: Settings, color: 'purple' },
              { label: 'Offline Mode', icon: Smartphone, color: 'orange' }
            ].map((action, index) => (
              <button key={index} className={`p-4 rounded-xl border transition-all duration-300 hover:scale-105 ${
                action.color === 'blue' ? 'border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20' :
                action.color === 'green' ? 'border-green-500/30 bg-green-500/10 hover:bg-green-500/20' :
                action.color === 'purple' ? 'border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20' :
                'border-orange-500/30 bg-orange-500/10 hover:bg-orange-500/20'
              }`}>
                <action.icon className={`w-6 h-6 mb-2 ${
                  action.color === 'blue' ? 'text-blue-400' :
                  action.color === 'green' ? 'text-green-400' :
                  action.color === 'purple' ? 'text-purple-400' :
                  'text-orange-400'
                }`} />
                <div className="text-white text-sm font-medium">{action.label}</div>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-black text-white overflow-x-hidden">
      <Sidebar />
      <MainContent />
    </div>
  );
};

export default SmartAttendanceSystem;
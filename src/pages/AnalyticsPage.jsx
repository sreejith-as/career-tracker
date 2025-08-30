import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { TrendingUp, Target, Clock, Award, Calendar, Users } from 'lucide-react';

function AnalyticsPage() {
  // Empty data - will be populated as user adds applications
  const applicationTrends = [];
  const statusDistribution = [];
  const companyStats = [];
  const timeToResponse = [];

  const stats = [
    {
      title: 'Total Applications',
      value: '0',
      change: '+0%',
      changeType: 'neutral',
      icon: Target,
      color: 'blue'
    },
    {
      title: 'Response Rate',
      value: '0%',
      change: '+0%',
      changeType: 'neutral',
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Average Time to Response',
      value: '0 days',
      change: '0 days',
      changeType: 'neutral',
      icon: Clock,
      color: 'yellow'
    },
    {
      title: 'Interview Conversion',
      value: '0%',
      change: '+0%',
      changeType: 'neutral',
      icon: Award,
      color: 'purple'
    }
  ];

  const getStatColor = (color) => {
    switch (color) {
      case 'blue': return 'bg-blue-100 text-blue-600';
      case 'green': return 'bg-green-100 text-green-600';
      case 'yellow': return 'bg-yellow-100 text-yellow-600';
      case 'purple': return 'bg-purple-100 text-purple-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const EmptyChart = ({ title, description }) => (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">{title}</h2>
      <div className="flex items-center justify-center h-64 text-gray-400">
        <div className="text-center">
          <BarChart className="h-12 w-12 mx-auto mb-4" />
          <p className="text-sm">{description}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Search Analytics</h1>
          <p className="text-gray-600">Track your progress and optimize your job search strategy</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-200">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${getStatColor(stat.color)}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-semibold px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                    {stat.change}
                  </span>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-gray-600">{stat.title}</div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Application Trends */}
          <div className="lg:col-span-2">
            <EmptyChart 
              title="Application Trends" 
              description="Charts will appear here as you add job applications"
            />
          </div>

          {/* Status Distribution */}
          <div>
            <EmptyChart 
              title="Application Status" 
              description="Status breakdown will show here"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-8">
          {/* Company Applications */}
          <div>
            <EmptyChart 
              title="Top Companies Applied" 
              description="Company statistics will appear here"
            />
          </div>

          {/* Response Time */}
          <div>
            <EmptyChart 
              title="Response Time Distribution" 
              description="Response time data will show here"
            />
          </div>
        </div>

        {/* Getting Started Message */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">Start Building Your Analytics</h2>
          <p className="text-blue-100 mb-6">
            Add job applications to see detailed analytics and insights about your job search progress.
          </p>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold">
            Add Your First Application
          </button>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;
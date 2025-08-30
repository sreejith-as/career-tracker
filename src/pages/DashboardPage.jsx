import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  TrendingUp, 
  Briefcase, 
  Clock, 
  Target, 
  ArrowRight,
  Plus,
  Calendar,
  Bell,
  FileText
} from 'lucide-react';

function DashboardPage() {
  const { user } = useAuth();
  
  // Empty state - no hardcoded data
  const stats = {
    totalApplications: 0,
    activeApplications: 0,
    interviews: 0,
    successRate: 0
  };

  const recentApplications = [];
  const upcomingTasks = [];

  const getStatusColor = (status) => {
    switch (status) {
      case 'interview':
        return 'bg-yellow-100 text-yellow-800';
      case 'applied':
        return 'bg-blue-100 text-blue-800';
      case 'to_apply':
        return 'bg-gray-100 text-gray-800';
      case 'offer':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatStatus = (status) => {
    switch (status) {
      case 'to_apply':
        return 'To Apply';
      case 'applied':
        return 'Applied';
      case 'interview':
        return 'Interview';
      case 'offer':
        return 'Offer';
      case 'rejected':
        return 'Rejected';
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.name?.split(' ')[0] || 'there'}!</h1>
              <p className="text-gray-600">Here's what's happening with your job search</p>
            </div>
            <Link
              to="/board"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Add Application</span>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-xl">
                <Briefcase className="h-6 w-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{stats.totalApplications}</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600">Total Applications</h3>
            <p className="text-gray-400 text-sm mt-2 font-medium">Get started by adding applications</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-yellow-100 p-3 rounded-xl">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{stats.activeApplications}</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600">Active Applications</h3>
            <p className="text-gray-400 text-sm mt-2 font-medium">Applications in progress</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-xl">
                <Target className="h-6 w-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{stats.interviews}</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600">Interviews</h3>
            <p className="text-gray-400 text-sm mt-2 font-medium">Scheduled interviews</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-xl">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">{stats.successRate}%</span>
            </div>
            <h3 className="text-sm font-medium text-gray-600">Success Rate</h3>
            <p className="text-gray-400 text-sm mt-2 font-medium">Track your progress</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Applications */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">Recent Applications</h2>
                  <Link
                    to="/board"
                    className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1 transition-colors"
                  >
                    <span>View all</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="p-6">
                {recentApplications.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <div className="bg-gray-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <Briefcase className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No applications yet</h3>
                    <p className="text-gray-600 mb-4">Start tracking your job applications to see them here</p>
                    <Link
                      to="/board"
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg font-medium flex items-center space-x-2 mx-auto w-fit"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add First Application</span>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recentApplications.map((app) => (
                      <div
                        key={app.id}
                        className="flex items-center space-x-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
                      >
                        <img
                          src={app.logo}
                          alt={app.company}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{app.title}</h3>
                          <p className="text-gray-600 text-sm">{app.company}</p>
                        </div>
                        <div className="text-right">
                          <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                            {formatStatus(app.status)}
                          </span>
                          <p className="text-gray-500 text-xs mt-1">{app.appliedAt}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-gray-900">Upcoming Tasks</h2>
              </div>
              <div className="p-6">
                {upcomingTasks.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <div className="bg-gray-100 p-3 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                      <Calendar className="h-6 w-6" />
                    </div>
                    <p className="text-sm">No upcoming tasks</p>
                    <p className="text-xs text-gray-400 mt-1">Tasks will appear here as you add applications</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {upcomingTasks.map((task) => (
                      <div key={task.id} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 mt-1">
                          {task.type === 'interview' && (
                            <div className="bg-yellow-100 p-2 rounded-lg">
                              <Calendar className="h-4 w-4 text-yellow-600" />
                            </div>
                          )}
                          {task.type === 'followup' && (
                            <div className="bg-blue-100 p-2 rounded-lg">
                              <Bell className="h-4 w-4 text-blue-600" />
                            </div>
                          )}
                          {task.type === 'apply' && (
                            <div className="bg-green-100 p-2 rounded-lg">
                              <FileText className="h-4 w-4 text-green-600" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{task.title}</p>
                          <p className="text-gray-500 text-sm">{task.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
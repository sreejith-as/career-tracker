import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Plus, MoreVertical, Calendar, MapPin, Building2, Filter } from 'lucide-react';
import { useNotification } from '../contexts/NotificationContext';

function BoardPage() {
  const { addNotification } = useNotification();
  
  const [applications, setApplications] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  
  const filters = [
    { id: 'all', label: 'All Applications', color: 'bg-gray-100' },
    { id: 'to_apply', label: 'To Apply', color: 'bg-gray-100' },
    { id: 'applied', label: 'Applied', color: 'bg-blue-100' },
    { id: 'interview', label: 'Interview', color: 'bg-yellow-100' },
    { id: 'offer', label: 'Offer', color: 'bg-green-100' },
    { id: 'rejected', label: 'Rejected', color: 'bg-red-100' }
  ];

  const [columns, setColumns] = useState({
    to_apply: {
      id: 'to_apply',
      title: 'To Apply',
      color: 'bg-gray-100',
      items: []
    },
    applied: {
      id: 'applied',
      title: 'Applied',
      color: 'bg-blue-100',
      items: []
    },
    interview: {
      id: 'interview',
      title: 'Interview',
      color: 'bg-yellow-100',
      items: []
    },
    offer: {
      id: 'offer',
      title: 'Offer',
      color: 'bg-green-100',
      items: []
    },
    rejected: {
      id: 'rejected',
      title: 'Rejected',
      color: 'bg-red-100',
      items: []
    }
  });

  const [isAddingApplication, setIsAddingApplication] = useState(false);
  const [newApplication, setNewApplication] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    jobUrl: ''
  });

  const getFilteredApplications = () => {
    if (activeFilter === 'all') {
      return Object.values(columns).flatMap(column => column.items);
    }
    return columns[activeFilter]?.items || [];
  };

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) {
      return;
    }

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const start = columns[source.droppableId];
    const finish = columns[destination.droppableId];

    if (start === finish) {
      const newItems = Array.from(start.items);
      const [removed] = newItems.splice(source.index, 1);
      newItems.splice(destination.index, 0, removed);

      const newColumn = {
        ...start,
        items: newItems
      };

      setColumns({
        ...columns,
        [newColumn.id]: newColumn
      });
      return;
    }

    const startItems = Array.from(start.items);
    const [removed] = startItems.splice(source.index, 1);
    const newStart = {
      ...start,
      items: startItems
    };

    const finishItems = Array.from(finish.items);
    finishItems.splice(destination.index, 0, removed);
    const newFinish = {
      ...finish,
      items: finishItems
    };

    setColumns({
      ...columns,
      [newStart.id]: newStart,
      [newFinish.id]: newFinish
    });

    addNotification({
      type: 'success',
      title: 'Application updated',
      message: `Moved "${removed.title}" to ${finish.title}`
    });
  };

  const handleAddApplication = () => {
    if (!newApplication.title || !newApplication.company) {
      addNotification({
        type: 'error',
        title: 'Missing information',
        message: 'Please fill in at least the job title and company name.'
      });
      return;
    }

    const application = {
      id: Date.now().toString(),
      title: newApplication.title,
      company: newApplication.company,
      location: newApplication.location || 'Remote',
      salary: newApplication.salary || 'Not specified',
      appliedAt: null,
      logo: 'https://images.pexels.com/photos/280471/pexels-photo-280471.jpeg?auto=compress&cs=tinysrgb&w=100'
    };

    setColumns(prev => ({
      ...prev,
      to_apply: {
        ...prev.to_apply,
        items: [application, ...prev.to_apply.items]
      }
    }));

    setApplications(prev => [application, ...prev]);

    setNewApplication({
      title: '',
      company: '',
      location: '',
      salary: '',
      jobUrl: ''
    });
    setIsAddingApplication(false);

    addNotification({
      type: 'success',
      title: 'Application added',
      message: `Added ${application.title} at ${application.company}`
    });
  };

  const ApplicationCard = ({ application, index }) => (
    <Draggable draggableId={application.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-white rounded-xl p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 cursor-pointer ${
            snapshot.isDragging ? 'shadow-lg rotate-2' : ''
          }`}
        >
          <div className="flex items-start justify-between mb-3">
            <img
              src={application.logo}
              alt={application.company}
              className="h-10 w-10 rounded-lg object-cover"
            />
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>
          <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{application.title}</h3>
          <div className="flex items-center space-x-1 text-gray-600 mb-2">
            <Building2 className="h-3 w-3" />
            <span className="text-sm">{application.company}</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-500 mb-2">
            <MapPin className="h-3 w-3" />
            <span className="text-xs">{application.location}</span>
          </div>
          {application.salary && (
            <div className="text-green-600 font-medium text-sm mb-3">{application.salary}</div>
          )}
          {application.appliedAt && (
            <div className="flex items-center space-x-1 text-gray-400 text-xs">
              <Calendar className="h-3 w-3" />
              <span>Applied {application.appliedAt}</span>
            </div>
          )}
          {application.interviewDate && (
            <div className="flex items-center space-x-1 text-yellow-600 text-xs font-medium mt-2">
              <Calendar className="h-3 w-3" />
              <span>Interview {application.interviewDate}</span>
            </div>
          )}
        </div>
      )}
    </Draggable>
  );

  const FilteredView = () => {
    const filteredApplications = getFilteredApplications();
    
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {filters.find(f => f.id === activeFilter)?.label}
          </h2>
          <span className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full font-medium">
            {filteredApplications.length} applications
          </span>
        </div>
        
        {filteredApplications.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <div className="bg-gray-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Building2 className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No applications found</h3>
            <p className="text-gray-600 mb-4">
              {activeFilter === 'all' 
                ? 'Start by adding your first job application'
                : `No applications in ${filters.find(f => f.id === activeFilter)?.label} status`
              }
            </p>
            <button
              onClick={() => setIsAddingApplication(true)}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg font-medium flex items-center space-x-2 mx-auto"
            >
              <Plus className="h-4 w-4" />
              <span>Add Application</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredApplications.map((application, index) => (
              <div key={application.id} className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <img
                    src={application.logo}
                    alt={application.company}
                    className="h-10 w-10 rounded-lg object-cover"
                  />
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{application.title}</h3>
                <div className="flex items-center space-x-1 text-gray-600 mb-2">
                  <Building2 className="h-3 w-3" />
                  <span className="text-sm">{application.company}</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-500 mb-2">
                  <MapPin className="h-3 w-3" />
                  <span className="text-xs">{application.location}</span>
                </div>
                {application.salary && (
                  <div className="text-green-600 font-medium text-sm mb-3">{application.salary}</div>
                )}
                {application.appliedAt && (
                  <div className="flex items-center space-x-1 text-gray-400 text-xs">
                    <Calendar className="h-3 w-3" />
                    <span>Applied {application.appliedAt}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Application Board</h1>
              <p className="text-gray-600">Track and manage your job applications</p>
            </div>
            <button
              onClick={() => setIsAddingApplication(true)}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Add Application</span>
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8">
          <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-100 inline-flex space-x-1">
            <Filter className="h-5 w-5 text-gray-400 ml-2 my-auto" />
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                  activeFilter === filter.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {filter.label}
                {filter.id !== 'all' && (
                  <span className="ml-2 text-xs opacity-75">
                    ({columns[filter.id]?.items.length || 0})
                  </span>
                )}
                {filter.id === 'all' && (
                  <span className="ml-2 text-xs opacity-75">
                    ({Object.values(columns).reduce((total, col) => total + col.items.length, 0)})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Add Application Modal */}
        {isAddingApplication && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 w-full max-w-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Add New Application</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
                  <input
                    type="text"
                    value={newApplication.title}
                    onChange={(e) => setNewApplication({...newApplication, title: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Senior Frontend Developer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
                  <input
                    type="text"
                    value={newApplication.company}
                    onChange={(e) => setNewApplication({...newApplication, company: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Google"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={newApplication.location}
                    onChange={(e) => setNewApplication({...newApplication, location: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. San Francisco, CA"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Salary Range</label>
                  <input
                    type="text"
                    value={newApplication.salary}
                    onChange={(e) => setNewApplication({...newApplication, salary: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. $120k - $150k"
                  />
                </div>
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setIsAddingApplication(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddApplication}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Application
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        {activeFilter === 'all' ? (
          /* Kanban Board View */
          <DragDropContext onDragEnd={onDragEnd}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 overflow-x-auto min-h-[600px]">
              {Object.values(columns).map((column) => (
                <div key={column.id} className="min-w-[280px]">
                  <div className={`${column.color} rounded-t-xl px-4 py-3`}>
                    <div className="flex items-center justify-between">
                      <h2 className="font-semibold text-gray-800">{column.title}</h2>
                      <span className="bg-white/50 text-gray-700 text-xs px-2 py-1 rounded-full font-medium">
                        {column.items.length}
                      </span>
                    </div>
                  </div>
                  
                  <Droppable droppableId={column.id}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`bg-gray-50 rounded-b-xl p-4 min-h-[500px] transition-colors duration-200 ${
                          snapshot.isDraggingOver ? 'bg-blue-50 ring-2 ring-blue-200' : ''
                        }`}
                      >
                        <div className="space-y-3">
                          {column.items.map((item, index) => (
                            <ApplicationCard key={item.id} application={item} index={index} />
                          ))}
                          {provided.placeholder}
                          
                          {column.items.length === 0 && (
                            <div className="text-center py-8 text-gray-400">
                              <div className="text-sm">No applications yet</div>
                              {column.id === 'to_apply' && (
                                <button
                                  onClick={() => setIsAddingApplication(true)}
                                  className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
                                >
                                  Add your first application
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </Droppable>
                </div>
              ))}
            </div>
          </DragDropContext>
        ) : (
          /* Filtered List View */
          <FilteredView />
        )}
      </div>
    </div>
  );
}

export default BoardPage;
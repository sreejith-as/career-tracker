import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { 
  Upload, 
  FileText, 
  Eye, 
  Download, 
  Trash2, 
  Plus,
  Brain,
  Calendar,
  FileUp
} from 'lucide-react';
import { useNotification } from '../contexts/NotificationContext';

function ResumesPage() {
  const { addNotification } = useNotification();
  const [resumes, setResumes] = useState([]);

  const onDrop = (acceptedFiles) => {
    acceptedFiles.forEach((file) => {
      // Validate file type
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        addNotification({
          type: 'error',
          title: 'Invalid file type',
          message: 'Please upload only PDF, DOC, or DOCX files'
        });
        return;
      }

      // Validate file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        addNotification({
          type: 'error',
          title: 'File too large',
          message: 'Please upload files smaller than 10MB'
        });
        return;
      }

      const newResume = {
        id: Date.now().toString(),
        fileName: file.name,
        uploadedAt: new Date().toISOString().split('T')[0],
        fileSize: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        status: 'uploading',
        analysisScore: null,
        textContent: null,
        file: file
      };

      setResumes(prev => [newResume, ...prev]);

      // Simulate upload process
      setTimeout(() => {
        setResumes(prev => prev.map(resume => 
          resume.id === newResume.id 
            ? { 
                ...resume, 
                status: 'pending',
                textContent: `Sample extracted text from ${file.name}:\n\nExtracted resume content will appear here after processing...`
              }
            : resume
        ));
        addNotification({
          type: 'success',
          title: 'Resume uploaded',
          message: `${file.name} has been uploaded successfully`
        });
      }, 1500);
    });
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxSize: 10 * 1024 * 1024 // 10MB
  });

  const analyzeResume = (resumeId) => {
    setResumes(prev => prev.map(resume =>
      resume.id === resumeId
        ? { ...resume, status: 'analyzing' }
        : resume
    ));

    // Simulate AI analysis
    setTimeout(() => {
      const score = Math.floor(Math.random() * 30) + 70; // Random score between 70-100
      setResumes(prev => prev.map(resume =>
        resume.id === resumeId
          ? { 
              ...resume, 
              status: 'analyzed', 
              analysisScore: score,
              textContent: 'AI analysis complete. Resume content has been processed and analyzed for optimization opportunities.'
            }
          : resume
      ));
      addNotification({
        type: 'success',
        title: 'Analysis complete',
        message: `Your resume scored ${score}/100`
      });
    }, 3000);
  };

  const deleteResume = (resumeId) => {
    setResumes(prev => prev.filter(resume => resume.id !== resumeId));
    addNotification({
      type: 'info',
      title: 'Resume deleted',
      message: 'Resume has been removed from your collection'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'analyzed':
        return 'bg-green-100 text-green-800';
      case 'analyzing':
        return 'bg-blue-100 text-blue-800';
      case 'uploading':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume Management</h1>
          <p className="text-gray-600">Upload, analyze, and optimize your resumes with AI</p>
        </div>

        {/* Upload Area */}
        <div className="mb-8">
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 cursor-pointer ${
              isDragActive
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400 bg-white'
            }`}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center space-y-4">
              <div className={`p-4 rounded-full ${
                isDragActive ? 'bg-blue-100' : 'bg-gray-100'
              }`}>
                <FileUp className={`h-8 w-8 ${
                  isDragActive ? 'text-blue-600' : 'text-gray-600'
                }`} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {isDragActive ? 'Drop your resume here' : 'Upload your resume'}
                </h3>
                <p className="text-gray-600 mb-2">
                  Drag and drop your resume file here, or click to browse
                </p>
                <p className="text-sm text-gray-500">
                  Supports PDF, DOC, DOCX files up to 10MB
                </p>
              </div>
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg font-medium flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>Choose File</span>
              </button>
            </div>
          </div>
        </div>

        {/* Resume List */}
        <div className="space-y-4">
          {resumes.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <div className="bg-gray-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Upload className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No resumes uploaded yet</h3>
              <p className="text-gray-600">Upload your first resume to get started with AI analysis</p>
            </div>
          ) : (
            resumes.map((resume) => (
              <div
                key={resume.id}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 p-3 rounded-xl">
                      <FileText className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{resume.fileName}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>Uploaded {resume.uploadedAt}</span>
                        </div>
                        <span>•</span>
                        <span>{resume.fileSize}</span>
                        <span>•</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(resume.status)}`}>
                          {resume.status === 'analyzing' ? 'Analyzing...' : resume.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    {resume.analysisScore && (
                      <div className="text-center">
                        <div className={`text-2xl font-bold ${getScoreColor(resume.analysisScore)}`}>
                          {resume.analysisScore}
                        </div>
                        <div className="text-xs text-gray-500">Score</div>
                      </div>
                    )}

                    <div className="flex items-center space-x-2">
                      {resume.status === 'pending' && (
                        <button
                          onClick={() => analyzeResume(resume.id)}
                          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-md hover:shadow-lg font-medium flex items-center space-x-2"
                        >
                          <Brain className="h-4 w-4" />
                          <span>Analyze</span>
                        </button>
                      )}
                      
                      {resume.status === 'analyzing' && (
                        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-medium flex items-center space-x-2">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                          <span>Analyzing...</span>
                        </div>
                      )}

                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200">
                        <Download className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteResume(resume.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {resume.analysisScore && (
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-green-50 rounded-xl p-4">
                        <h4 className="font-semibold text-green-800 mb-2">Strengths</h4>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Analysis will show strengths here</li>
                          <li>• Based on resume content</li>
                          <li>• Personalized feedback</li>
                        </ul>
                      </div>
                      <div className="bg-yellow-50 rounded-xl p-4">
                        <h4 className="font-semibold text-yellow-800 mb-2">Improvements</h4>
                        <ul className="text-sm text-yellow-700 space-y-1">
                          <li>• AI suggestions will appear here</li>
                          <li>• Optimization recommendations</li>
                          <li>• Industry-specific advice</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-4">
                        <h4 className="font-semibold text-blue-800 mb-2">Suggestions</h4>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Tailored recommendations</li>
                          <li>• Keyword optimization</li>
                          <li>• Format improvements</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ResumesPage;
import React, { useState } from 'react';
import {
  User,
  Lock,
  FileText,
  Calendar,
  TestTube,
  Pill,
  Download,
  Eye,
  Bell,
  Shield,
  Phone
} from 'lucide-react';

const PatientPortal = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const upcomingAppointments = [
    {
      date: '2025-01-15',
      time: '10:00 AM',
      doctor: 'Dr. John Smith',
      department: 'General Medicine',
      type: 'Follow-up'
    },
    {
      date: '2025-01-22',
      time: '2:30 PM',
      doctor: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      type: 'Consultation'
    }
  ];

  const recentResults = [
    {
      date: '2025-01-08',
      test: 'Complete Blood Count',
      status: 'Normal',
      doctor: 'Dr. John Smith'
    },
    {
      date: '2025-01-05',
      test: 'Chest X-Ray',
      status: 'Normal',
      doctor: 'Dr. Emily Davis'
    }
  ];

  const medications = [
    {
      name: 'Lisinopril 10mg',
      dosage: 'Once daily',
      prescribedBy: 'Dr. Sarah Johnson',
      refillsLeft: 2
    },
    {
      name: 'Metformin 500mg',
      dosage: 'Twice daily',
      prescribedBy: 'Dr. John Smith',
      refillsLeft: 1
    }
  ];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Patient <span className="text-orange-500">Portal</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Secure access to your medical records, appointments, and health information
              </p>
            </div>
          </div>
        </section>

        {/* Login Form */}
        <section className="py-16">
          <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-8">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-orange-500" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Secure Login
                </h2>
                <p className="text-gray-600">
                  Access your personal health information
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={loginData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="password"
                      id="password"
                      name="password"
                      required
                      value={loginData.password}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Enter your password"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-orange-600 hover:text-orange-500">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-200"
                >
                  Sign In
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  Don't have an account?{' '}
                  <a href="#" className="text-orange-600 hover:text-orange-500 font-medium">
                    Register here
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Patient Portal Dashboard</h1>
          <div className="flex items-center space-x-4">
            <Bell className="h-6 w-6 text-gray-400" />
            <button
              onClick={() => setIsLoggedIn(false)}
              className="text-orange-600 hover:text-orange-500 font-medium"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-xl font-semibold mb-4">Welcome to your portal 🎉</h2>
        <p className="text-gray-600">Here you will see appointments, results, and medications.</p>
      </div>
    </div>
  );
};

export default PatientPortal;

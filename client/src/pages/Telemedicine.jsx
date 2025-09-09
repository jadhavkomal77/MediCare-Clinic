import React, { useState } from 'react';
import {
  Video,
  Calendar,
  Clock,
  Monitor,
  Wifi,
  CheckCircle,
  User,
  Phone,
  Mail,
  Shield,
  Globe,
  Headphones
} from 'lucide-react';

const Telemedicine = () => {
  const [appointmentData, setAppointmentData] = useState({
    patientName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    consultationType: '',
    symptoms: '',
    urgency: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setAppointmentData({
      ...appointmentData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Telemedicine appointment:', appointmentData);
    setIsSubmitted(true);
  };

  const features = [
    {
      icon: <Video className="h-8 w-8 text-orange-500" />,
      title: 'HD Video Consultations',
      description: 'Crystal clear video calls with your healthcare provider'
    },
    {
      icon: <Shield className="h-8 w-8 text-orange-500" />,
      title: 'HIPAA Compliant',
      description: 'Secure, encrypted platform protecting your privacy'
    },
    {
      icon: <Clock className="h-8 w-8 text-orange-500" />,
      title: 'Flexible Scheduling',
      description: 'Book appointments that fit your busy schedule'
    },
    {
      icon: <Globe className="h-8 w-8 text-orange-500" />,
      title: 'Remote Monitoring',
      description: 'Track vital signs and health metrics from home'
    }
  ];

  const consultationTypes = [
    'General Consultation',
    'Follow-up Appointment',
    'Prescription Renewal',
    'Mental Health Counseling',
    'Chronic Disease Management',
    'Second Opinion',
    'Preventive Care Discussion'
  ];

  const timeSlots = [
    '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
    '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'
  ];

  const requirements = [
    {
      icon: <Monitor className="h-10 w-10 text-orange-500" />,
      title: 'Computer or Tablet',
      description: 'Desktop, laptop, or tablet with camera and microphone'
    },
    {
      icon: <Wifi className="h-10 w-10 text-orange-500" />,
      title: 'Stable Internet',
      description: 'Reliable broadband connection for smooth video calls'
    },
    {
      icon: <Headphones className="h-10 w-10 text-orange-500" />,
      title: 'Audio Equipment',
      description: 'Headphones or speakers for clear communication'
    }
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Telemedicine Appointment Scheduled!
          </h2>
          <p className="text-gray-600 mb-6">
            Your virtual consultation has been scheduled. You'll receive a confirmation
            email with the video call link and instructions.
          </p>
          <div className="space-y-2 text-left bg-gray-50 p-4 rounded-lg mb-6">
            <p><span className="font-semibold">Patient:</span> {appointmentData.patientName}</p>
            <p><span className="font-semibold">Date:</span> {appointmentData.preferredDate}</p>
            <p><span className="font-semibold">Time:</span> {appointmentData.preferredTime}</p>
            <p><span className="font-semibold">Type:</span> {appointmentData.consultationType}</p>
          </div>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setAppointmentData({
                patientName: '',
                email: '',
                phone: '',
                preferredDate: '',
                preferredTime: '',
                consultationType: '',
                symptoms: '',
                urgency: ''
              });
            }}
            className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-200"
          >
            Schedule Another Appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="text-orange-500">Telemedicine</span> Services
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Connect with our healthcare professionals from the comfort of your home.
              Secure, convenient, and professional virtual consultations.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Virtual Healthcare Benefits
            </h2>
            <p className="text-xl text-gray-600">
              Experience quality healthcare without leaving your home
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-200">
                <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-100">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <Video className="h-12 w-12 text-orange-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Schedule Virtual Consultation
              </h2>
              <p className="text-gray-600">
                Book your telemedicine appointment and connect with our healthcare team
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Patient Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <User className="h-5 w-5 text-orange-500 mr-2" />
                  Patient Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="patientName" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="patientName"
                      name="patientName"
                      required
                      value={appointmentData.patientName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={appointmentData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={appointmentData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
              </div>

              {/* Appointment Details */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Calendar className="h-5 w-5 text-orange-500 mr-2" />
                  Appointment Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="preferredDate" className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      required
                      value={appointmentData.preferredDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="preferredTime" className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Time *
                    </label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      required
                      value={appointmentData.preferredTime}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="">Select time slot</option>
                      {timeSlots.map((time, index) => (
                        <option key={index} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="consultationType" className="block text-sm font-medium text-gray-700 mb-2">
                      Consultation Type *
                    </label>
                    <select
                      id="consultationType"
                      name="consultationType"
                      required
                      value={appointmentData.consultationType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="">Select consultation type</option>
                      {consultationTypes.map((type, index) => (
                        <option key={index} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="urgency" className="block text-sm font-medium text-gray-700 mb-2">
                      Urgency Level *
                    </label>
                    <select
                      id="urgency"
                      name="urgency"
                      required
                      value={appointmentData.urgency}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="">Select urgency</option>
                      <option value="routine">Routine</option>
                      <option value="urgent">Urgent</option>
                      <option value="emergency">Emergency</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Symptoms */}
              <div>
                <label htmlFor="symptoms" className="block text-sm font-medium text-gray-700 mb-2">
                  Symptoms or Reason for Visit *
                </label>
                <textarea
                  id="symptoms"
                  name="symptoms"
                  required
                  rows="4"
                  value={appointmentData.symptoms}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                  placeholder="Please describe your symptoms or reason for the consultation"
                ></textarea>
              </div>

              <div className="text-center pt-6">
                <button
                  type="submit"
                  className="bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition-colors duration-200 transform hover:scale-105"
                >
                  Schedule Virtual Appointment
                </button>
                <p className="text-sm text-gray-500 mt-4">
                  You'll receive a confirmation email with video call instructions
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Technical Requirements */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Technical Requirements
            </h2>
            <p className="text-xl text-gray-600">
              Ensure you have everything needed for a smooth virtual consultation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {requirements.map((req, index) => (
              <div key={index} className="text-center bg-gray-50 rounded-lg p-6">
                <div className="bg-orange-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  {req.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {req.title}
                </h3>
                <p className="text-gray-600">{req.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Need Technical Support?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Our technical support team is here to help you with any issues
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+15551234567"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-200 flex items-center justify-center"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Support: (555) 123-4567
            </a>
            <a
              href="mailto:support@mediclinic.com"
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors duration-200 flex items-center justify-center"
            >
              <Mail className="h-5 w-5 mr-2" />
              Email Support
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Telemedicine;

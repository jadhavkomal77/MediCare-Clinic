import React from 'react';
import { 
  Award, 
  Users, 
  Heart, 
  Clock, 
  GraduationCap, 
  Stethoscope,
  MapPin,
  Phone
} from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Users className="h-8 w-8" />, number: '10,000+', label: 'Patients Treated' },
    { icon: <Award className="h-8 w-8" />, number: '15+', label: 'Years Experience' },
    { icon: <Heart className="h-8 w-8" />, number: '98%', label: 'Success Rate' },
    { icon: <Clock className="h-8 w-8" />, number: '24/7', label: 'Emergency Care' }
  ];

  const team = [
    {
      name: 'Dr. John Smith',
      specialty: 'Chief Medical Officer',
      qualifications: 'MD, FACP, Internal Medicine',
      experience: '15 years',
      image: 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      qualifications: 'MD, FACC, Cardiology',
      experience: '12 years',
      image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. Michael Brown',
      specialty: 'Pediatrician',
      qualifications: 'MD, FAAP, Pediatrics',
      experience: '10 years',
      image: 'https://images.pexels.com/photos/6749814/pexels-photo-6749814.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const facilities = [
    'State-of-the-art diagnostic equipment',
    'Modern surgical facilities',
    '24/7 emergency department',
    'Advanced laboratory services',
    'Digital X-ray and imaging',
    'Comfortable patient rooms',
    'Pharmacy services',
    'Rehabilitation center'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              About <span className="text-orange-500">MediCare Clinic</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Dedicated to providing exceptional healthcare services with compassion, 
              expertise, and state-of-the-art medical technology.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Our Mission & Vision
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                    <Heart className="h-6 w-6 text-orange-500 mr-2" />
                    Our Mission
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    To provide comprehensive, compassionate, and quality healthcare services 
                    that improve the health and well-being of our community. We strive to 
                    deliver patient-centered care with the highest standards of medical excellence.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                    <Award className="h-6 w-6 text-orange-500 mr-2" />
                    Our Vision
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    To be the leading healthcare provider in our region, recognized for 
                    innovation, excellence in patient care, and our commitment to improving 
                    community health through advanced medical practices and compassionate service.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/7089400/pexels-photo-7089400.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Medical Team"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-orange-100">
              Numbers that reflect our commitment to excellence
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-orange-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl lg:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-orange-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Expert Medical Team
            </h2>
            <p className="text-xl text-gray-600">
              Our experienced doctors are dedicated to providing you with the best possible care
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((doctor, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden group hover:transform hover:scale-105 transition-all duration-300">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{doctor.name}</h3>
                  <p className="text-orange-600 font-semibold mb-2">{doctor.specialty}</p>
                  <div className="space-y-1 text-gray-600">
                    <p className="flex items-center">
                      <GraduationCap className="h-4 w-4 mr-2" />
                      {doctor.qualifications}
                    </p>
                    <p className="flex items-center">
                      <Award className="h-4 w-4 mr-2" />
                      {doctor.experience} experience
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modern Medical Facility"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                World-Class Facilities
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our clinic is equipped with the latest medical technology and modern facilities 
                to ensure you receive the best possible care in a comfortable environment.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {facilities.map((facility, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Stethoscope className="h-5 w-5 text-orange-500 flex-shrink-0" />
                    <span className="text-gray-700">{facility}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Visit Our Clinic
            </h2>
            <p className="text-xl text-gray-300">
              We're here to serve you with convenient location and hours
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-center md:justify-start space-x-3">
                  <MapPin className="h-5 w-5 text-orange-500" />
                  <span>123 Medical Center Drive, Healthcare City, HC 12345</span>
                </div>
                <div className="flex items-center justify-center md:justify-start space-x-3">
                  <Phone className="h-5 w-5 text-orange-500" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center justify-center md:justify-start space-x-3">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <span>24/7 Emergency Services</span>
                </div>
              </div>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-semibold mb-6">Office Hours</h3>
              <div className="space-y-2 text-gray-300">
                <p><span className="text-white font-semibold">Monday - Friday:</span> 8:00 AM - 6:00 PM</p>
                <p><span className="text-white font-semibold">Saturday:</span> 9:00 AM - 4:00 PM</p>
                <p><span className="text-white font-semibold">Sunday:</span> 10:00 AM - 2:00 PM</p>
                <p className="text-orange-400 font-semibold">Emergency services available 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
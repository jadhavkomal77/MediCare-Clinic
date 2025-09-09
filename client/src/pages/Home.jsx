import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Clock, 
  Shield, 
  Users, 
  Heart, 
  Calendar, 
  Phone,
  MapPin,
  CheckCircle,
  Star,
  Award,
  Zap,
  Globe,
  Mail
} from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Clock className="h-8 w-8 text-orange-500" />,
      title: '24/7 Emergency Care',
      description: 'Round-the-clock medical assistance for urgent cases'
    },
    {
      icon: <Shield className="h-8 w-8 text-orange-500" />,
      title: 'Expert Medical Team',
      description: 'Certified doctors with years of experience'
    },
    {
      icon: <Users className="h-8 w-8 text-orange-500" />,
      title: 'Patient-Centered Care',
      description: 'Personalized treatment plans for every patient'
    },
    {
      icon: <Heart className="h-8 w-8 text-orange-500" />,
      title: 'Compassionate Service',
      description: 'Caring for your health with empathy and dedication'
    },
    {
      icon: <Award className="h-8 w-8 text-orange-500" />,
      title: 'Accredited Facility',
      description: 'JCI accredited with international quality standards'
    },
    {
      icon: <Zap className="h-8 w-8 text-orange-500" />,
      title: 'Advanced Technology',
      description: 'Latest medical equipment and digital health records'
    },
    {
      icon: <Globe className="h-8 w-8 text-orange-500" />,
      title: 'Telemedicine',
      description: 'Virtual consultations and remote monitoring'
    },
    {
      icon: <Mail className="h-8 w-8 text-orange-500" />,
      title: 'Patient Portal',
      description: 'Secure online access to your medical records'
    }
  ];

  const services = [
    'General Medicine',
    'Cardiology',
    'Pediatrics',
    'Orthopedics',
    'Dermatology',
    'Laboratory Services'
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Exceptional care and professional staff. Dr. Smith helped me recover quickly from my condition.'
    },
    {
      name: 'Michael Brown',
      rating: 5,
      text: 'The clinic provides excellent service with modern facilities. Highly recommend!'
    },
    {
      name: 'Emily Davis',
      rating: 5,
      text: 'Great experience with online booking and prompt medical attention. Thank you!'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Your Health, 
                <span className="text-orange-500"> Our Priority</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Experience world-class healthcare with our team of expert doctors and modern facilities. 
                We're committed to providing exceptional medical care for you and your family.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/appointments"
                  className="bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-200 text-center"
                >
                  Book Appointment
                </Link>
                <Link
                  to="/services"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors duration-200 text-center"
                >
                  Our Services
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/7089617/pexels-photo-7089617.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Medical Care"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose MediCare Clinic?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide comprehensive healthcare services with a focus on quality, 
              compassion, and patient satisfaction.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

      {/* Services Overview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Comprehensive Medical Services
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our clinic offers a wide range of medical services to meet all your healthcare needs. 
                From routine checkups to specialized treatments, we're here to help.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {services.map((service, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-orange-500 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/services"
                className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-200 inline-block"
              >
                View All Services
              </Link>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Medical Services"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-300">
              Ready to schedule your appointment or have questions? Contact us today.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Phone className="h-8 w-8 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <p className="text-gray-300">+1 (555) 123-4567</p>
            </div>
            <div className="text-center">
              <MapPin className="h-8 w-8 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-300">123 Medical Center Dr, Healthcare City</p>
            </div>
            <div className="text-center">
              <Calendar className="h-8 w-8 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Book Online</h3>
              <Link
                to="/appointments"
                className="text-orange-400 hover:text-orange-300 transition-colors duration-200"
              >
                Schedule Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Our Patients Say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it - hear from our satisfied patients.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
                <p className="font-semibold text-gray-900">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
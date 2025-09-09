import React from 'react';
import { 
  Heart, 
  Baby, 
  Bone, 
  Eye, 
  Brain, 
  Stethoscope,
  TestTube,
  Pill,
  Activity,
  Shield,
  Clock,
  Users
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Stethoscope className="h-12 w-12 text-orange-500" />,
      title: 'General Medicine',
      description: 'Comprehensive primary care services including routine checkups, preventive care, and treatment of common illnesses.',
      features: ['Annual Physical Exams', 'Chronic Disease Management', 'Preventive Care', 'Health Screenings']
    },
    {
      icon: <Heart className="h-12 w-12 text-orange-500" />,
      title: 'Cardiology',
      description: 'Specialized heart care including diagnosis and treatment of cardiovascular diseases.',
      features: ['ECG Testing', 'Heart Disease Treatment', 'Cholesterol Management', 'Cardiac Rehabilitation']
    },
    {
      icon: <Baby className="h-12 w-12 text-orange-500" />,
      title: 'Pediatrics',
      description: 'Complete healthcare services for infants, children, and adolescents.',
      features: ['Well-Child Visits', 'Immunizations', 'Growth Monitoring', 'Pediatric Care']
    },
    {
      icon: <Bone className="h-12 w-12 text-orange-500" />,
      title: 'Orthopedics',
      description: 'Treatment of bone, joint, muscle, and ligament conditions and injuries.',
      features: ['Joint Replacement', 'Sports Medicine', 'Fracture Care', 'Physical Therapy']
    },
    {
      icon: <Eye className="h-12 w-12 text-orange-500" />,
      title: 'Dermatology',
      description: 'Comprehensive skin care including diagnosis and treatment of skin conditions.',
      features: ['Skin Cancer Screening', 'Acne Treatment', 'Cosmetic Procedures', 'Skin Allergies']
    },
    {
      icon: <Brain className="h-12 w-12 text-orange-500" />,
      title: 'Neurology',
      description: 'Specialized care for disorders of the nervous system including brain and spine.',
      features: ['Headache Treatment', 'Epilepsy Care', 'Stroke Prevention', 'Neurological Testing']
    },
    {
      icon: <TestTube className="h-12 w-12 text-orange-500" />,
      title: 'Laboratory Services',
      description: 'Complete diagnostic testing with rapid results and accurate analysis.',
      features: ['Blood Tests', 'Urine Analysis', 'Pathology', 'Rapid Results']
    },
    {
      icon: <Activity className="h-12 w-12 text-orange-500" />,
      title: 'Emergency Care',
      description: '24/7 emergency medical services for urgent and critical conditions.',
      features: ['24/7 Availability', 'Trauma Care', 'Critical Care', 'Emergency Surgery']
    }
  ];

  const specializedServices = [
    {
      icon: <Pill className="h-8 w-8 text-orange-500" />,
      title: 'Pharmacy Services',
      description: 'On-site pharmacy with prescription medications and health consultations.'
    },
    {
      icon: <Shield className="h-8 w-8 text-orange-500" />,
      title: 'Immunizations',
      description: 'Complete vaccination services for children and adults.'
    },
    {
      icon: <Clock className="h-8 w-8 text-orange-500" />,
      title: 'Same-Day Appointments',
      description: 'Urgent care appointments available for immediate medical needs.'
    },
    {
      icon: <Users className="h-8 w-8 text-orange-500" />,
      title: 'Family Medicine',
      description: 'Comprehensive care for patients of all ages and family members.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Our Medical <span className="text-orange-500">Services</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive healthcare services delivered by experienced medical professionals 
            using state-of-the-art technology and compassionate care.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Complete Healthcare Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From routine checkups to specialized treatments, we offer comprehensive 
              medical services to meet all your healthcare needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow duration-300 group">
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-50 p-3 rounded-lg group-hover:bg-orange-100 transition-colors duration-300">
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-gray-700">
                          <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Additional Services
            </h2>
            <p className="text-xl text-gray-600">
              Extended care options to support your complete health and wellness journey
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specializedServices.map((service, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
                <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance & Payment */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Insurance & Payment Options
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              We accept most major insurance plans and offer flexible payment options 
              to make healthcare accessible to everyone.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Insurance Accepted</h3>
                <ul className="space-y-1 text-gray-600">
                  <li>• Medicare & Medicaid</li>
                  <li>• Blue Cross Blue Shield</li>
                  <li>• Aetna</li>
                  <li>• Cigna</li>
                  <li>• UnitedHealthcare</li>
                  <li>• And many more...</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Payment Methods</h3>
                <ul className="space-y-1 text-gray-600">
                  <li>• Cash & Check</li>
                  <li>• Credit & Debit Cards</li>
                  <li>• Payment Plans</li>
                  <li>• HSA/FSA Accounts</li>
                  <li>• Online Payments</li>
                  <li>• Financial Assistance</li>
                </ul>
              </div>
            </div>
          </div>
          <div>
            <img
              src="https://images.pexels.com/photos/48603/pexels-photo-48603.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Insurance and Payment"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-orange-500 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Schedule Your Appointment?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Take the first step towards better health. Our team is ready to provide 
            you with exceptional medical care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/appointments"
              className="bg-white text-orange-500 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Book Appointment Online
            </a>
            <a
              href="tel:+15551234567"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-orange-500 transition-colors duration-200"
            >
              Call (555) 123-4567
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

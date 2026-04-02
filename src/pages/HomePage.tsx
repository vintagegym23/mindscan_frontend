import { Link } from 'react-router-dom';
import { Brain, TrendingUp, Users, ArrowRight } from 'lucide-react';
import PrimaryButton from '../components/PrimaryButton';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Understand Your Mind, Begin Your Journey
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            MindScan uses advanced AI technology to help you understand your mental health better.
            Track your mood, connect with professionals, and take control of your wellbeing.
          </p>
          <Link to="/register">
            <PrimaryButton className="bg-white !text-black hover:!bg-white hover:!text-gray-900">
  Get Started
  <ArrowRight className="inline ml-2 h-5 w-5" />
</PrimaryButton>
          </Link>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Brain className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                AI-Powered Assessment
              </h3>
              <p className="text-gray-600">
                Upload your photo and receive an instant mood severity assessment using cutting-edge AI technology.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Track Your Progress
              </h3>
              <p className="text-gray-600">
                Monitor your mental health journey over time with detailed history and insightful analytics.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <Users className="h-8 w-8 text-amber-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Connect with Professionals
              </h3>
              <p className="text-gray-600">
                Schedule appointments with healthcare providers and manage your treatment plan all in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 text-white rounded-full text-2xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Upload Your Image
              </h3>
              <p className="text-gray-600">
                Take a selfie or upload a photo of yourself to begin the assessment process.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 text-white rounded-full text-2xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Receive Your Analysis
              </h3>
              <p className="text-gray-600">
                Our AI analyzes your facial expressions and provides a detailed mood severity score.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 text-white rounded-full text-2xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Track and Manage
              </h3>
              <p className="text-gray-600">
                View your history, schedule appointments, and provide feedback on your treatments.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blue-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-xl mb-8">
            Join thousands of users who have taken control of their mental health with MindScan.
          </p>
          <Link to="/register">
            <PrimaryButton className="bg-white text-blue-500 hover:bg-gray-100">
              Create Your Account
              <ArrowRight className="inline ml-2 h-5 w-5" />
            </PrimaryButton>
          </Link>
        </div>
      </section>
    </div>
  );
}

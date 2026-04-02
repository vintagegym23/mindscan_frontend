import { useEffect, useState } from 'react';
import { Heart, MessageSquare, CheckCircle, Lightbulb } from 'lucide-react';
import InfoCard from '../components/InfoCard';
import PrimaryButton from '../components/PrimaryButton';
import api from '../api/api'; // Import our Django API service

// Define the Treatment interface
interface Treatment {
  id: string;
  name: string;
  description: string;
  start_date: string;
  has_feedback: boolean;
  feedback_text: string | null;
}

export default function FeedbackPage() {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTreatment, setSelectedTreatment] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState('');

  // useEffect to fetch data from our API
  useEffect(() => {
    fetchTreatments();
  }, []);

  const fetchTreatments = async () => {
    setLoading(true);
    try {
      const response = await api.get('/treatments/');
      let data = response.data;
      
      // This block is to add sample data *if* the backend returns none
      if (!data || data.length === 0) {
        console.log("No treatments found, creating sample data...");
        const sampleTreatments = [
          {
            name: 'Cognitive Behavioral Therapy',
            description: 'Weekly therapy sessions focused on identifying and changing negative thought patterns.',
          },
          {
            name: 'Mindfulness Meditation',
            description: 'Daily meditation practice to reduce stress and improve emotional regulation.',
          },
        ];
        
        // Post the new sample treatments
        // We do this one by one since ViewSet create doesn't support list creation by default
        await api.post('/treatments/', sampleTreatments[0]);
        await api.post('/treatments/', sampleTreatments[1]);
        
        // Re-fetch the data
        const newData = await api.get('/treatments/');
        data = newData.data;
      }
      
      if (data) setTreatments(data);
    } catch (error) {
      console.error("Failed to fetch treatments:", error);
    } finally {
      setLoading(false);
    }
  };

  // Handle submitting feedback
  const handleSubmitFeedback = async () => {
    if (!selectedTreatment || !feedbackText.trim()) return;

    try {
      // Send a PATCH request to update the feedback
      await api.patch(`/treatments/${selectedTreatment}/`, {
        has_feedback: true,
        feedback_text: feedbackText,
      });

      setSelectedTreatment(null);
      setFeedbackText('');
      fetchTreatments(); // Re-fetch to show the update
    } catch (error) {
      console.error("Failed to submit feedback:", error);
    }
  };

  const getTreatmentIcon = (name: string) => {
    if (name.includes('Therapy')) return Heart;
    if (name.includes('Meditation')) return MessageSquare;
    return Lightbulb;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <InfoCard>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Treatment Feedback</h1>
          <p className="text-gray-600 mb-6">
            Your feedback helps us understand what's working and what needs adjustment in your treatment plan.
            Please share your honest thoughts about each treatment.
          </p>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Treatments</h2>
            <div className="space-y-4">
              {treatments.map((treatment) => {
                const Icon = getTreatmentIcon(treatment.name);
                // Each item in the map MUST return ONE top-level element.
                // This 'div' is that one element.
                return (
                  <div
                    key={treatment.id}
                    className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <Icon className="h-6 w-6 text-blue-500" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900">{treatment.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">{treatment.description}</p>
                          <p className="text-xs text-gray-500 mt-2">
                            Started: {new Date(treatment.start_date).toLocaleDateString()}
                          </p>

                          {selectedTreatment === treatment.id && (
                            <div className="mt-4 space-y-3">
                              <textarea
                                value={feedbackText}
                                onChange={(e) => setFeedbackText(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                rows={4}
                                placeholder="Share your experience with this treatment..."
                              />
                              <div className="flex space-x-2">
                                <PrimaryButton onClick={handleSubmitFeedback}>
                                  Submit Feedback
                                </PrimaryButton>
                                <button
                                  onClick={() => {
                                    setSelectedTreatment(null);
                                    setFeedbackText('');
                                  }}
                                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex-shrink-0 ml-4">
                        {treatment.has_feedback ? (
                          <div className="flex items-center space-x-2 text-green-600">
                            <CheckCircle className="h-5 w-5" />
                            <span className="text-sm font-medium">Feedback Provided</span>
                          </div>
                        ) : (
                          !selectedTreatment && (
                            <PrimaryButton onClick={() => setSelectedTreatment(treatment.id)}>
                              Provide Feedback
                            </PrimaryButton>
                          )
                        )}
                      </div>
                    </div>

                    {treatment.has_feedback && treatment.feedback_text && (
                      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-gray-700">
                          <strong>Your Feedback:</strong> {treatment.feedback_text}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-start space-x-3">
              <Lightbulb className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-amber-900 mb-1">Tip</h3>
                <p className="text-sm text-amber-800">
                  Be specific about what aspects of the treatment are helping or not helping.
                  Include details about any side effects, changes in mood, or improvements you've noticed.
                  Your detailed feedback helps your care team make better decisions about your treatment plan.
                </p>
              </div>
            </div>
          </div>
        </InfoCard>
      </div>
    </div>
  );
}
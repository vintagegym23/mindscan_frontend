import { useState } from 'react';
import { Upload, Camera, Loader } from 'lucide-react';
import InfoCard from '../components/InfoCard';
import PrimaryButton from '../components/PrimaryButton';
import api from '../api/api.ts'; // 1. Import our new Django API service

// Removed supabase and useAuth imports

interface AssessmentResult {
  score: number;
  severity: string;
  recommendations: string[];
}

export default function AssessmentPage() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [error, setError] = useState('');

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setResult(null); // Clear previous results
      setError('');
    }
  };

  // --- THIS IS THE UPDATED FUNCTION ---
  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      // 2. Create a FormData object to send the image file
      const formData = new FormData();
      formData.append('image', selectedImage);

      // 3. Send the image to your Django API
      // Our api.js interceptor automatically adds the auth token
      const response = await api.post('/assessments/create/', formData, {
        headers: {
          // This header is necessary for file uploads
          'Content-Type': 'multipart/form-data',
        },
      });

      // 4. Set the result directly from the API response
      // The response.data will be the Assessment object from Django
      setResult(response.data);

    } catch (err: any) {
      console.error('Analysis error:', err);
      let errorMsg = 'Failed to analyze image. Please try again.';
      if (err.response?.data?.image) {
        errorMsg = err.response.data.image[0]; // Show specific backend error if available
      } else if (err.response?.status === 401) {
        errorMsg = 'You are not logged in. Please log in and try again.';
      }
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };
  // --- END OF UPDATED FUNCTION ---


  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Minimal':
        return 'text-green-600';
      case 'Moderate':
        return 'text-amber-600';
      case 'Severe':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Mood Assessment</h1>

        <InfoCard className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Upload Images</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Image</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-h-48 mx-auto rounded-lg mb-4"
                  />
                ) : (
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="cursor-pointer text-blue-500 hover:text-blue-600 font-medium"
                >
                  {imagePreview ? 'Change Image' : 'Click to upload'}
                </label>
                <p className="text-xs text-gray-500 mt-2">PNG, JPG up to 10MB</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Use Camera</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <input
                  type="file"
                  accept="image/*"
                  capture="user"
                  onChange={handleImageSelect}
                  className="hidden"
                  id="camera-capture"
                />
                <label
                  htmlFor="camera-capture"
                  className="cursor-pointer text-blue-500 hover:text-blue-600 font-medium"
                >
                  Take Photo
                </label>
                <p className="text-xs text-gray-500 mt-2">Use your device camera</p>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          <PrimaryButton
            onClick={handleAnalyze}
            disabled={!selectedImage || loading}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader className="inline h-5 w-5 animate-spin mr-2" />
                Analyzing...
              </>
            ) : (
              'Analyze Images'
            )}
          </PrimaryButton>
        </InfoCard>

        {/* This part remains the same and will now show the real data */}
        {result && (
          <InfoCard>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Assessment Results</h2>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Depression Severity Score</h3>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Score</span>
                <span className="text-sm font-medium text-gray-900">{result.score}/100</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-blue-500 h-4 rounded-full transition-all duration-300"
                  style={{ width: `${result.score}%` }}
                ></div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Severity Level:</h3>
              <p className={`text-2xl font-bold ${getSeverityColor(result.severity)}`}>
                {result.severity}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Recommendations:</h3>
              <ul className="space-y-2">
                {result.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> This assessment is for informational purposes only and does not replace professional medical advice.
                Please consult with a healthcare provider for proper diagnosis and treatment.
              </p>
            </div>
          </InfoCard>
        )}
      </div>
    </div>
  );
}
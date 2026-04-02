import { useEffect, useState } from 'react';
import { Activity, Calendar, Users, Award } from 'lucide-react';
import InfoCard from '../components/InfoCard';
import api from '../api/api';  // Import our Django API service

// Define interfaces to match our Django models
interface Assessment {
  id: string;
  score: number;
  severity: string;
  created_at: string; // Django sends dates as ISO strings
}

interface Appointment {
  id: string;
  doctor_name: string;
  appointment_date: string; // Django sends dates as ISO strings
  status: string;
  notes: string;
}

export default function DashboardPage() {
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [nextAppointment, setNextAppointment] = useState<Appointment | null>(null);
  const [loading, setLoading] = useState(true);

  // This useEffect hook fetches all data when the page loads
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        // --- THIS IS THE FIXED PART ---
        // 1. Fetch assessments from /api/assessments/
        const assessmentResponse = await api.get('/assessments/');
        setAssessments(assessmentResponse.data);

        // 2. Fetch appointments from /api/appointments/
        const apptResponse = await api.get('/appointments/');
        const allAppointments: Appointment[] = apptResponse.data;
        
        // Find the next upcoming appointment
        const upcoming = allAppointments
          .filter(appt => appt.status === 'Upcoming' && new Date(appt.appointment_date) > new Date())
          .sort((a, b) => new Date(a.appointment_date).getTime() - new Date(b.appointment_date).getTime());

        if (upcoming.length > 0) {
          setNextAppointment(upcoming[0]);
        }
        // --- END OF FIXED PART ---

      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false); // This runs no matter what
      }
    }

    fetchData();
  }, []); // Empty array means this runs once when the page loads

  // Get the most recent assessment from the list
  const latestAssessment = assessments[0];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Minimal':
        return 'bg-green-100 text-green-800';
      case 'Moderate':
        return 'bg-amber-100 text-amber-800';
      case 'Severe':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  // Your JSX is perfect and will now show the real data
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Patient Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <InfoCard>
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Activity className="h-8 w-8 text-blue-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Assessment Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {latestAssessment ? latestAssessment.score : 'N/A'}
                </p>
                <p className="text-xs text-gray-500">Latest assessment</p>
              </div>
            </div>
          </InfoCard>

          <InfoCard>
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Calendar className="h-8 w-8 text-green-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Next Appointment</p>
                <p className="text-lg font-bold text-gray-900">
                  {nextAppointment
                    ? new Date(nextAppointment.appointment_date).toLocaleDateString()
                    : 'None'}
                </p>
                <p className="text-xs text-gray-500">
                  {nextAppointment ? nextAppointment.doctor_name : 'No upcoming'}
                </p>
              </div>
            </div>
          </InfoCard>

          <InfoCard>
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Award className="h-8 w-8 text-amber-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Sessions</p>
                <p className="text-2xl font-bold text-gray-900">{assessments.length}</p>
                <p className="text-xs text-gray-500">Completed</p>
              </div>
            </div>
          </InfoCard>

          <InfoCard>
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-blue-500" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Care Team</p>
                <p className="text-2xl font-bold text-gray-900">1</p> {/* Placeholder */}
                <p className="text-xs text-gray-500">Healthcare providers</p>
              </div>
            </div>
          </InfoCard>
        </div>

        <InfoCard>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Assessment History</h2>

          {latestAssessment && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Latest Score</span>
                <span className="text-sm font-medium text-gray-900">{latestAssessment.score}/100</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${latestAssessment.score}%` }}
                ></div>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Severity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {assessments.length > 0 ? (
                  assessments.map((assessment) => (
                    <tr key={assessment.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(assessment.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowGrap text-sm text-gray-900">
                        {assessment.score}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getSeverityColor(
                            assessment.severity
                          )}`}
                        >
                          {assessment.severity}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button className="text-blue-500 hover:text-blue-600">View Details</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">
                      No assessments yet. Start by taking your first assessment!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </InfoCard>
      </div>
    </div>
  );
}
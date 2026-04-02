import { useEffect, useState } from 'react';
import { Plus, Calendar, Clock, User } from 'lucide-react';
import InfoCard from '../components/InfoCard';
import PrimaryButton from '../components/PrimaryButton';
import api from '../api/api'; // 1. Import our Django API service

// 2. Define the Appointment interface
interface Appointment {
  id: string;
  doctor_name: string;
  appointment_date: string;
  status: string;
  notes: string;
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewForm, setShowNewForm] = useState(false);
  const [formData, setFormData] = useState({
    doctor_name: '',
    appointment_date: '',
    notes: '',
  });

  // 3. useEffect to fetch data from our API
  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const response = await api.get('/appointments/');
      setAppointments(response.data);
    } catch (error) {
      console.error("Failed to fetch appointments:", error);
    } finally {
      setLoading(false);
    }
  };

  // 4. Handle submitting a new appointment
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // POST the new appointment data
      await api.post('/appointments/', {
        ...formData,
        status: 'Upcoming', // Set default status
      });
      
      // Reset form and refresh the list
      setFormData({ doctor_name: '', appointment_date: '', notes: '' });
      setShowNewForm(false);
      fetchAppointments(); // Re-fetch to show the new appointment
    } catch (error) {
      console.error("Failed to create appointment:", error);
    }
  };

  // 5. Handle canceling an appointment
  const handleCancel = async (id: string) => {
    try {
      // Send a PATCH request to update just the status
      await api.patch(`/appointments/${id}/`, { status: 'Cancelled' });
      fetchAppointments(); // Re-fetch to show the change
    } catch (error) {
      console.error("Failed to cancel appointment:", error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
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

  // The rest of your JSX remains the same
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <InfoCard>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
            <PrimaryButton onClick={() => setShowNewForm(!showNewForm)}>
              <Plus className="inline h-5 w-5 mr-1" />
              Schedule New
            </PrimaryButton>
          </div>

          {showNewForm && (
            <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-4">Schedule New Appointment</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Doctor Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.doctor_name}
                    onChange={(e) => setFormData({ ...formData, doctor_name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Dr. Smith"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={formData.appointment_date}
                    onChange={(e) => setFormData({ ...formData, appointment_date: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Notes (Optional)
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    placeholder="Any additional information..."
                  />
                </div>
                <div className="flex space-x-3">
                  <PrimaryButton type="submit">Schedule</PrimaryButton>
                  <button
                    type="button"
                    onClick={() => setShowNewForm(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          )}

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Appointments</h2>
            {appointments.length > 0 ? (
              <div className="space-y-4">
                {appointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="h-6 w-6 text-blue-500" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {appointment.doctor_name}
                          </h3>
                          <div className="mt-2 space-y-1">
                            <div className="flex items-center text-sm text-gray-600">
                              <Calendar className="h-4 w-4 mr-2" />
                              {new Date(appointment.appointment_date).toLocaleDateString()}
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Clock className="h-4 w-4 mr-2" />
                              {new Date(appointment.appointment_date).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </div>
                          </div>
                          {appointment.notes && (
                            <p className="mt-2 text-sm text-gray-600">{appointment.notes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <span
                          className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                            appointment.status
                          )}`}
                        >
                          {appointment.status}
                        </span>
                        {appointment.status === 'Upcoming' && (
                          <div className="flex space-x-2">
                            <button className="text-sm text-blue-500 hover:text-blue-600">
                              Reschedule
                            </button>
                            <button
                              onClick={() => handleCancel(appointment.id)}
                              className="text-sm text-red-500 hover:text-red-600"
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                        {appointment.status === 'Completed' && (
                          <button className="text-sm text-blue-500 hover:text-blue-600">
                            View Summary
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 py-8">
                No appointments scheduled yet. Click "Schedule New" to book your first appointment.
              </p>
            )}
          </div>
        </InfoCard>
      </div>
    </div>
  );
}
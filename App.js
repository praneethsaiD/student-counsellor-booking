import React, { useState, useEffect } from "react";

// Mock counsellors data
const MOCK_COUNSELLORS = [
  {
    id: "c1",
    name: "Dr. Aisha Rao",
    specialty: "Academic Stress & Time Management",
    rating: 4.8,
    bio: "PhD in Educational Psychology with 8 years of counselling experience working with university students.",
    location: "Online / Campus - Counseling Room A",
  },
  {
    id: "c2",
    name: "Mr. Rohit Singh",
    specialty: "Anxiety & Depression",
    rating: 4.6,
    bio: "Licensed counsellor focusing on CBT for young adults.",
    location: "Online / Campus - Counseling Room B",
  },
  {
    id: "c3",
    name: "Ms. Priya Menon",
    specialty: "Family Issues & Career Guidance",
    rating: 4.7,
    bio: "Experienced in family therapy and career counselling for college students.",
    location: "Online only",
  },
  {
    id: "c4",
    name: "Ms. Hema",
    specialty: "Relationship & Interpersonal Issues",
    rating: 4.9,
    bio: "Clinical psychologist experienced with relationship counseling and peer conflicts.",
    location: "Campus - Counseling Room C",
  },
];

// Utility functions for local storage
const getFromStorage = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : [];
  } catch (error) {
    console.error("Error getting from storage:", error);
    return [];
  }
};

const setToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Error setting to storage:", error);
  }
};

// Status color helper
const getStatusColor = (status) => {
  switch (status) {
    case "accepted": return "#10B981";
    case "rejected": return "#EF4444";
    case "cancelled": return "#6B7280";
    default: return "#F59E0B"; // pending
  }
};

// Main App Component
export default function CounselorBookingApp() {
  const [currentScreen, setCurrentScreen] = useState("UserType");
  const [screenParams, setScreenParams] = useState({});

  const navigate = (screen, params = {}) => {
    setCurrentScreen(screen);
    setScreenParams(params);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "UserType":
        return <UserTypeScreen navigate={navigate} />;
      case "StudentHome":
        return <StudentHomeScreen navigate={navigate} />;
      case "CounsellorDetail":
        return <CounsellorDetailScreen navigate={navigate} params={screenParams} />;
      case "StudentBookings":
        return <StudentBookingsScreen navigate={navigate} />;
      case "CounsellorLogin":
        return <CounsellorLoginScreen navigate={navigate} />;
      case "CounsellorDashboard":
        return <CounsellorDashboardScreen navigate={navigate} params={screenParams} />;
      default:
        return <UserTypeScreen navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderScreen()}
    </div>
  );
}

// User Type Selection Screen
function UserTypeScreen({ navigate }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-5">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">Welcome</h1>
        <h2 className="text-lg text-gray-600 mb-8">Choose how you'd like to enter</h2>

        <button
          className="w-full bg-emerald-500 text-white text-xl font-bold py-5 px-8 rounded-xl mb-4 hover:bg-emerald-600 transition-colors"
          onClick={() => navigate("StudentHome")}
        >
          <div>I'm a Student</div>
          <div className="text-sm font-normal opacity-90">Book counseling sessions</div>
        </button>

        <button
          className="w-full bg-indigo-600 text-white text-xl font-bold py-5 px-8 rounded-xl hover:bg-indigo-700 transition-colors"
          onClick={() => navigate("CounsellorLogin")}
        >
          <div>I'm a Counsellor</div>
          <div className="text-sm font-normal opacity-90">Manage appointments</div>
        </button>
      </div>
    </div>
  );
}

// Student Home Screen
function StudentHomeScreen({ navigate }) {
  return (
    <div className="min-h-screen">
      <div className="flex justify-between items-center p-4 bg-white shadow-sm">
        <h1 className="text-2xl font-bold">Available Counsellors</h1>
        <button
          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
          onClick={() => navigate("StudentBookings")}
        >
          My Bookings
        </button>
      </div>

      <div className="p-4 space-y-4">
        {MOCK_COUNSELLORS.map((counsellor) => (
          <div key={counsellor.id} className="bg-white p-4 rounded-xl shadow-sm">
            <div className="mb-3">
              <h3 className="text-xl font-bold mb-1">{counsellor.name}</h3>
              <p className="text-indigo-600 font-medium">{counsellor.specialty}</p>
            </div>

            <p className="text-gray-600 text-sm mb-3">
              ⭐ {counsellor.rating} • 📍 {counsellor.location}
            </p>
            <p className="text-gray-700 mb-4 line-clamp-3">{counsellor.bio}</p>

            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 border border-gray-300 rounded-lg text-indigo-600 font-semibold hover:bg-gray-50 transition-colors"
                onClick={() => navigate("CounsellorDetail", { counsellor })}
              >
                View Details
              </button>
              <button
                className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors"
                onClick={() => navigate("CounsellorDetail", { counsellor })}
              >
                Book
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Counsellor Detail Screen
function CounsellorDetailScreen({ navigate, params }) {
  const { counsellor } = params;
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [mode, setMode] = useState("online");
  const [notes, setNotes] = useState("");
  const [studentName, setStudentName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const nextHour = new Date(now.getTime() + 60 * 60 * 1000);
    
    setDate(tomorrow.toISOString().split('T')[0]);
    setTime(nextHour.toTimeString().slice(0, 5));
  }, []);

  const confirmBooking = () => {
    const selectedDateTime = new Date(${date}T${time});
    
    if (selectedDateTime <= new Date()) {
      alert("Please choose a future date/time.");
      return;
    }
    if (!studentName.trim()) {
      alert("Please enter your name.");
      return;
    }

    setLoading(true);
    
    try {
      const booking = {
        id: ${counsellor.id}_${Date.now()},
        counsellorId: counsellor.id,
        counsellorName: counsellor.name,
        specialty: counsellor.specialty,
        studentName: studentName.trim(),
        datetime: selectedDateTime.toISOString(),
        mode,
        notes,
        status: "pending",
        createdAt: new Date().toISOString(),
      };

      const existing = getFromStorage("bookings");
      const updated = [booking, ...existing];
      setToStorage("bookings", updated);

      setLoading(false);
      alert(Booking Submitted! Requested ${selectedDateTime.toLocaleString()} with ${counsellor.name});
      navigate("StudentBookings");
    } catch (err) {
      setLoading(false);
      console.error(err);
      alert("Could not save booking. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white p-4 shadow-sm">
        <button
          onClick={() => navigate("StudentHome")}
          className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
        >
          ← Back to Counsellors
        </button>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h2 className="text-xl font-bold mb-1">{counsellor.name}</h2>
          <p className="text-indigo-600 font-medium mb-2">{counsellor.specialty}</p>
          <p className="text-gray-600 text-sm mb-3">
            ⭐ {counsellor.rating} • 📍 {counsellor.location}
          </p>
          <p className="text-gray-700">{counsellor.bio}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm">
          <div className="mb-4">
            <label className="block font-bold text-gray-900 mb-2">Your name</label>
            <input
              type="text"
              className="w-full bg-white p-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:outline-none"
              placeholder="Full name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="block font-bold text-gray-900 mb-2">Date & time</label>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input
                type="date"
                className="w-full bg-white p-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:outline-none"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
              <input
                type="time"
                className="w-full bg-white p-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:outline-none"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block font-bold text-gray-900 mb-2">Mode</label>
            <div className="flex gap-2">
              <button
                className={`flex-1 p-3 rounded-lg border text-center font-semibold transition-colors ${
                  mode === "online"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
                onClick={() => setMode("online")}
              >
                Online
              </button>
              <button
                className={`flex-1 p-3 rounded-lg border text-center font-semibold transition-colors ${
                  mode === "inperson"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
                onClick={() => setMode("inperson")}
              >
                In-person
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className="block font-bold text-gray-900 mb-2">Notes (optional)</label>
            <textarea
              className="w-full bg-white p-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:outline-none min-h-[90px] resize-none"
              placeholder="Optional details"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <button
            className={`w-full py-3 rounded-lg font-bold transition-colors ${
              loading
                ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
            onClick={confirmBooking}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Booking"}
          </button>
        </div>
      </div>
    </div>
  );
}

// Student Bookings Screen
function StudentBookingsScreen({ navigate }) {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    setBookings(getFromStorage("bookings"));
  }, []);

  const cancelBooking = (id) => {
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, status: "cancelled" } : b
    );
    setToStorage("bookings", updated);
    setBookings(updated);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white p-4 shadow-sm">
        <button
          onClick={() => navigate("StudentHome")}
          className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
        >
          ← Back to Counsellors
        </button>
      </div>

      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">My Bookings</h1>
        
        {bookings.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-600 text-lg">No bookings yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white p-4 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold mb-1">{booking.counsellorName || "Counsellor"}</h3>
                <p className="text-indigo-600 font-medium mb-2">{booking.specialty || ""}</p>
                <p className="text-gray-600 text-sm mb-2">
                  {new Date(booking.datetime).toLocaleString()}
                </p>
                <p className="text-gray-700 mb-2">Mode: {booking.mode}</p>
                <p
                  className="font-semibold mb-2"
                  style={{ color: getStatusColor(booking.status) }}
                >
                  {(booking.status || "pending").toUpperCase()}
                </p>
                {booking.notes && (
                  <p className="text-gray-700 mb-3">Notes: {booking.notes}</p>
                )}
                {booking.status === "pending" && (
                  <button
                    className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition-colors"
                    onClick={() => cancelBooking(booking.id)}
                  >
                    Cancel
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Counsellor Login Screen
function CounsellorLoginScreen({ navigate }) {
  const [id, setId] = useState("");

  const submit = () => {
    const found = MOCK_COUNSELLORS.find((c) => c.id === id.trim());
    if (!found) {
      alert("Invalid ID. Try: c1, c2, c3 or c4");
      return;
    }
    navigate("CounsellorDashboard", { counsellor: found });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">Counsellor Login</h1>
        <input
          type="text"
          className="w-full bg-white p-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:outline-none mb-4"
          placeholder="Enter ID (c1, c2, c3, or c4)"
          value={id}
          onChange={(e) => setId(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && submit()}
        />
        <button
          className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors"
          onClick={submit}
        >
          Login
        </button>
      </div>
    </div>
  );
}

// Counsellor Dashboard Screen
function CounsellorDashboardScreen({ navigate, params }) {
  const { counsellor } = params;
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const allBookings = getFromStorage("bookings");
    setBookings(allBookings.filter((b) => b.counsellorId === counsellor.id));
  }, [counsellor]);

  const updateBooking = (id, status) => {
    const allBookings = getFromStorage("bookings");
    const updated = allBookings.map((b) =>
      b.id === id ? { ...b, status } : b
    );
    setToStorage("bookings", updated);
    setBookings(updated.filter((b) => b.counsellorId === counsellor.id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white p-4 shadow-sm">
        <button
          onClick={() => navigate("CounsellorLogin")}
          className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
        >
          ← Back to Login
        </button>
      </div>

      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Welcome, {counsellor.name}</h1>

        {bookings.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-600 text-lg">No booking requests yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white p-4 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold mb-1">{booking.studentName || "Student"}</h3>
                <p className="text-gray-600 text-sm mb-2">
                  {new Date(booking.datetime).toLocaleString()}
                </p>
                <p className="text-gray-700 mb-2">Mode: {booking.mode}</p>
                {booking.notes && (
                  <p className="text-gray-700 mb-3">Notes: {booking.notes}</p>
                )}
                <p
                  className="font-semibold mb-3"
                  style={{ color: getStatusColor(booking.status) }}
                >
                  {(booking.status || "pending").toUpperCase()}
                </p>

                {booking.status === "pending" && (
                  <div className="flex gap-2">
                    <button
                      className="flex-1 bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
                      onClick={() => updateBooking(booking.id, "accepted")}
                    >
                      Accept
                    </button>
                    <button
                      className="flex-1 bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition-colors"
                      onClick={() => updateBooking(booking.id, "rejected")}
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
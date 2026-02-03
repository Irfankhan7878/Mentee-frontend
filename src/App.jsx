import React, { useState } from 'react';
import { Search, Star, Calendar, Clock, Award, Filter, MessageCircle, User, LogOut, TrendingUp, CheckCircle, Zap, Crown, Bell, Video, Eye, Users, MessageSquare, Send, X } from 'lucide-react';

const MOCK_MENTORS = [
  {
    id: 1,
    name: "Bhuvan",
    specialization: "NEET Qualified - Pursuing MBBS",
    exam: "NEET",
    price10min: 30,
    price45min: 120,
    monthlyPrice: 699,
    rating: 4.9,
    reviews: 85,
    tagline: "MBBS Student at King George Medical University, Lucknow",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bhuvan&backgroundColor=b6e3f4",
    expertise: ["NCERT Mastery", "Biology Concepts", "Time Management"],
    sessions: 180,
    college: "King George Medical University, Lucknow",
    availableNow: true,
    totalStudents: 142
  },
  {
    id: 2,
    name: "Firoz Alam",
    specialization: "UPSC CSE Rank 545",
    exam: "UPSC",
    price10min: 50,
    price45min: 180,
    monthlyPrice: 999,
    rating: 5.0,
    reviews: 120,
    tagline: "UPSC Rank Holder - Expert in Strategy & Answer Writing",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=FirozAlam&backgroundColor=ffdfbf",
    expertise: ["Answer Writing", "Optional Strategy", "Current Affairs"],
    sessions: 350,
    college: "UPSC CSE Rank 545",
    availableNow: false,
    totalStudents: 287
  },
  {
    id: 3,
    name: "Harish",
    specialization: "IIT JEE Qualified",
    exam: "IIT-JEE",
    price10min: 35,
    price45min: 150,
    monthlyPrice: 799,
    rating: 4.8,
    reviews: 95,
    tagline: "IIIT Hyderabad Student - JEE Expert",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Harish&backgroundColor=c0aede",
    expertise: ["Problem Solving", "Physics Concepts", "Mathematics"],
    sessions: 220,
    college: "IIIT Hyderabad",
    availableNow: true,
    totalStudents: 198
  },
  {
    id: 4,
    name: "Kesar",
    specialization: "CUET 99%ile - Jamia Millia Islamia",
    exam: "CUET",
    price10min: 25,
    price45min: 99,
    monthlyPrice: 599,
    rating: 4.9,
    reviews: 65,
    tagline: "CUET Topper at Jamia Millia Islamia",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kesar&backgroundColor=ffd5dc",
    expertise: ["CUET Pattern", "General Test", "Time Management"],
    sessions: 140,
    college: "Jamia Millia Islamia",
    availableNow: false,
    totalStudents: 124
  },
  {
    id: 5,
    name: "Javed Sir",
    specialization: "Career Counselor & Life Coach",
    exam: "Counseling",
    price10min: 30,
    price45min: 120,
    monthlyPrice: 699,
    rating: 5.0,
    reviews: 450,
    tagline: "Mentored 500+ Students for Better Future",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=JavedSir&backgroundColor=d1d4f9",
    expertise: ["Career Planning", "Mental Wellness", "Goal Setting"],
    sessions: 980,
    college: "Professional Career Counselor",
    availableNow: true,
    totalStudents: 532
  },
  {
    id: 6,
    name: "Shikhar Nagar",
    specialization: "DSA & Tech Interview Expert",
    exam: "Coding",
    price10min: 40,
    price45min: 180,
    monthlyPrice: 899,
    rating: 5.0,
    reviews: 185,
    tagline: "Software Engineer at Bangalore - LPU Alumni",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ShikharNagar&backgroundColor=b6e3f4",
    expertise: ["Data Structures", "Algorithms", "Tech Interviews"],
    sessions: 420,
    college: "Lovely Professional University - Software Engineer",
    availableNow: false,
    totalStudents: 356
  },
  {
    id: 7,
    name: "Puneet Kathpalia",
    specialization: "Full Stack Developer & DSA Expert",
    exam: "Coding",
    price10min: 40,
    price45min: 180,
    monthlyPrice: 899,
    rating: 5.0,
    reviews: 192,
    tagline: "Software Engineer at Bangalore - LPU Alumni",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=PuneetKathpalia&backgroundColor=c0f0c0",
    expertise: ["Full Stack Development", "System Design", "DSA Mastery"],
    sessions: 445,
    college: "Lovely Professional University - Software Engineer",
    availableNow: true,
    totalStudents: 378
  }
];

const RECENT_QA = [
  { id: 1, student: "Rahul K.", mentor: "Bhuvan", question: "How to revise NCERT Biology?", answer: "Focus on NCERT line by line. Make short notes.", time: "2h ago", likes: 24 },
  { id: 2, student: "Priya S.", mentor: "Firoz Alam", question: "Best UPSC Optional strategy?", answer: "Start with standard books, practice answer writing daily.", time: "5h ago", likes: 18 },
  { id: 3, student: "Amit V.", mentor: "Harish", question: "JEE Maths speed tips?", answer: "Practice 10-15 problems daily, focus on shortcuts.", time: "1d ago", likes: 31 }
];

const EXAM_CATEGORIES = [
  { name: "IIT-JEE", icon: "🎓", color: "from-blue-500 to-blue-600" },
  { name: "NEET", icon: "⚕️", color: "from-green-500 to-green-600" },
  { name: "UPSC", icon: "🏛️", color: "from-purple-500 to-purple-600" },
  { name: "CUET", icon: "📚", color: "from-pink-500 to-pink-600" },
  { name: "Coding", icon: "💻", color: "from-indigo-500 to-indigo-600" },
  { name: "Counseling", icon: "💡", color: "from-yellow-500 to-yellow-600" }
];

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [chatMentor, setChatMentor] = useState(null);
  const [messages, setMessages] = useState({});
  const [currentMessage, setCurrentMessage] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const sendMentorReply = (mentorId, mentorName) => {
    setTimeout(() => {
      const replies = [
        `Hi! I'm ${mentorName}. How can I help you today?`,
        `Sure, I'd be happy to help! What specific topic do you want to discuss?`,
        `That's a great question! Let me explain...`,
        `I understand your concern. Here's my suggestion...`
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      
      setMessages(prev => ({
        ...prev,
        [mentorId]: [...(prev[mentorId] || []), {
          text: reply,
          sender: 'mentor',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]
      }));
    }, 2000);
  };

  const sendMessage = () => {
    if (!currentMessage.trim() || !chatMentor) return;
    
    const newMessage = {
      text: currentMessage,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => ({
      ...prev,
      [chatMentor.id]: [...(prev[chatMentor.id] || []), newMessage]
    }));

    setCurrentMessage('');
    sendMentorReply(chatMentor.id, chatMentor.name);
  };

  const [userRole, setUserRole] = useState(null);

  const AuthModal = () => {
    if (!showAuthModal) return null;

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden">
          {/* Close Button */}
          <button
            onClick={() => setShowAuthModal(false)}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg z-10"
          >
            <X size={24} className="text-gray-600" />
          </button>

          {!userRole ? (
            // Role Selection Screen
            <div className="bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 p-12">
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-3">Welcome to MENTEE</h1>
                <p className="text-lg text-gray-600">Choose your role to get started</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Mentee Card */}
                <button
                  onClick={() => setUserRole('mentee')}
                  className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-transparent hover:border-rose-300 cursor-pointer"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-rose-400 to-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                    <Users size={40} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Login as Mentee</h3>
                  <p className="text-gray-600 mb-6">Find expert mentors, get guidance, crack your exams</p>
                  <ul className="space-y-2 text-sm text-gray-700 mb-6">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-rose-400 rounded-full"></span>
                      Browse 100+ Mentors
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-rose-400 rounded-full"></span>
                      Book Sessions
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-rose-400 rounded-full"></span>
                      Chat & Ask Questions
                    </li>
                  </ul>
                  <div className="text-rose-500 font-semibold group-hover:translate-x-2 transition">
                    Continue →
                  </div>
                </button>

                {/* Mentor Card */}
                <button
                  onClick={() => setUserRole('mentor')}
                  className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-transparent hover:border-emerald-300 cursor-pointer"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                    <Award size={40} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Login as Mentor</h3>
                  <p className="text-gray-600 mb-6">Share your expertise, mentor students, earn money</p>
                  <ul className="space-y-2 text-sm text-gray-700 mb-6">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                      Create Profile
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                      Accept Sessions
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                      Earn & Grow
                    </li>
                  </ul>
                  <div className="text-emerald-500 font-semibold group-hover:translate-x-2 transition">
                    Continue →
                  </div>
                </button>
              </div>

              <div className="text-center text-sm text-gray-600">
                <p>Already have an account? <span className="text-purple-600 font-semibold cursor-pointer hover:underline">Sign In</span></p>
              </div>
            </div>
          ) : userRole === 'mentee' ? (
            // Mentee Login Form
            <div className="bg-gradient-to-br from-rose-50 to-orange-50 p-12">
              <div className="mb-8">
                <button
                  onClick={() => setUserRole(null)}
                  className="text-rose-600 font-semibold flex items-center gap-2 hover:gap-3 transition"
                >
                  ← Back
                </button>
              </div>

              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users size={32} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Join as Mentee</h2>
                <p className="text-gray-600 mt-2">Sign up or login to find your perfect mentor</p>
              </div>

              <form className="space-y-4 max-w-md mx-auto">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-400 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-400 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-400 focus:border-transparent transition"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setUser({ name: 'Student', role: 'mentee' });
                    setShowAuthModal(false);
                    setUserRole(null);
                  }}
                  className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white font-bold py-3 rounded-xl hover:shadow-lg transition-all transform hover:scale-105"
                >
                  Sign Up as Mentee
                </button>

                <p className="text-center text-sm text-gray-600">
                  Already have an account? <span className="text-rose-600 font-semibold cursor-pointer hover:underline">Sign In</span>
                </p>
              </form>
            </div>
          ) : (
            // Mentor Login Form
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-12">
              <div className="mb-8">
                <button
                  onClick={() => setUserRole(null)}
                  className="text-emerald-600 font-semibold flex items-center gap-2 hover:gap-3 transition"
                >
                  ← Back
                </button>
              </div>

              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Award size={32} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Join as Mentor</h2>
                <p className="text-gray-600 mt-2">Sign up or login to start mentoring and earning</p>
              </div>

              <form className="space-y-4 max-w-md mx-auto">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Expertise</label>
                  <input
                    type="text"
                    placeholder="e.g., IIT-JEE, NEET, UPSC"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setUser({ name: 'Mentor', role: 'mentor' });
                    setShowAuthModal(false);
                    setUserRole(null);
                  }}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-3 rounded-xl hover:shadow-lg transition-all transform hover:scale-105"
                >
                  Sign Up as Mentor
                </button>

                <p className="text-center text-sm text-gray-600">
                  Already have an account? <span className="text-emerald-600 font-semibold cursor-pointer hover:underline">Sign In</span>
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    );
  };

  const Header = () => (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div onClick={() => setCurrentPage('home')} className="flex items-center space-x-2 cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
              <Award className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">MENTEE</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <button onClick={() => setCurrentPage('home')} className="text-gray-700 hover:text-indigo-600 font-medium">Home</button>
            <button onClick={() => setCurrentPage('mentors')} className="text-gray-700 hover:text-indigo-600 font-medium">Find Mentors</button>
          </nav>
          {!user ? (
            <button onClick={() => setShowAuthModal(true)} className="px-8 py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all">Get Started</button>
          ) : (
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 font-medium">Hi, {user.name}!</span>
              <button onClick={() => setUser(null)} className="px-4 py-2 hover:bg-gray-100 rounded-lg">Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Find Your Perfect Mentor to
          <span className="block mt-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">Crack Your Dream Exam</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">Starting at just ₹25! Connect with experts who cracked IIT-JEE, NEET, UPSC, CUET and more.</p>
        
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-20">
          {EXAM_CATEGORIES.map((exam, idx) => (
            <button key={idx} onClick={() => setCurrentPage('mentors')} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-transparent hover:border-indigo-200">
              <div className={`text-4xl mb-4 bg-gradient-to-br ${exam.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-lg`}>
                {exam.icon}
              </div>
              <h3 className="font-bold text-base text-gray-900">{exam.name}</h3>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Recent Questions & Answers</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {RECENT_QA.map((qa) => (
              <div key={qa.id} className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold">{qa.student}</span>
                  <span className="text-xs text-gray-500">{qa.time}</span>
                </div>
                <h4 className="font-semibold mb-3">{qa.question}</h4>
                <div className="bg-white rounded-lg p-4 mb-3">
                  <p className="text-sm text-indigo-600 font-semibold mb-1">{qa.mentor}</p>
                  <p className="text-sm text-gray-700">{qa.answer}</p>
                </div>
                <span className="text-sm text-gray-600">👍 {qa.likes} helpful</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Start?</h2>
          <button onClick={() => setCurrentPage('mentors')} className="bg-white text-indigo-600 px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105">Find Your Mentor Now</button>
        </div>
      </section>
    </div>
  );

  const MentorsPage = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Find Your Perfect Mentor</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_MENTORS.map(mentor => (
            <div key={mentor.id} className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all transform hover:-translate-y-1 p-6 border border-gray-100">
              <div className="flex items-start space-x-4 mb-4">
                <div className="relative">
                  <img src={mentor.image} alt={mentor.name} className="w-20 h-20 rounded-2xl border-2 border-indigo-100 shadow-sm" />
                  {mentor.availableNow && <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full shadow-sm"></div>}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-xl">{mentor.name}</h3>
                  <p className="text-indigo-600 font-semibold text-sm">{mentor.specialization}</p>
                  <p className="text-gray-600 text-xs mt-1">{mentor.college}</p>
                  <div className="flex items-center mt-2 space-x-3 text-xs">
                    <span className="flex items-center"><Star size={12} className="mr-1 fill-yellow-400 text-yellow-400" />{mentor.rating}</span>
                    <span className="flex items-center"><Users size={12} className="mr-1" />{mentor.totalStudents}+</span>
                  </div>
                </div>
              </div>

              {mentor.availableNow ? (
                <div className="mb-4 px-3 py-2 bg-green-50 rounded-lg flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                  <span className="text-sm font-semibold text-green-700">Available Now</span>
                </div>
              ) : (
                <div className="mb-4 px-3 py-2 bg-orange-50 rounded-lg">
                  <span className="text-sm text-orange-700">Next available: Today 6 PM</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 mb-4">
                <button
                  onClick={() => {
                    if (!user) {
                      setShowAuthModal(true);
                    } else {
                      setChatMentor(mentor);
                      setShowChatModal(true);
                    }
                  }}
                  className="bg-white border-2 border-indigo-600 text-indigo-600 py-2 rounded-xl font-semibold hover:bg-indigo-50 transition flex items-center justify-center space-x-1"
                >
                  <MessageCircle size={16} />
                  <span>Chat</span>
                </button>
                <button
                  onClick={() => { setSelectedMentor(mentor); setCurrentPage('profile'); }}
                  className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white py-2 rounded-xl font-semibold shadow-md hover:shadow-xl transition"
                >
                  Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const ProfilePage = () => {
    if (!selectedMentor) return null;
    
    const priceData = [
      { duration: "10 Minutes", price: selectedMentor.price10min, description: "Quick doubts & concepts" },
      { duration: "45 Minutes", price: selectedMentor.price45min, description: "In-depth session" },
      { duration: "1 Hour", price: Math.round(selectedMentor.price45min * 1.3), description: "Detailed discussion" }
    ];

    const weeklyPrice = Math.round(selectedMentor.monthlyPrice * 0.25);
    const monthlyPrice = selectedMentor.monthlyPrice;

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <button 
            onClick={() => setCurrentPage('mentors')} 
            className="mb-6 text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-2"
          >
            ← Back to Mentors
          </button>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* Header with Gradient */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-8 text-white">
              <div className="flex items-start gap-6">
                <img 
                  src={selectedMentor.image} 
                  alt={selectedMentor.name} 
                  className="w-32 h-32 rounded-2xl border-4 border-white shadow-lg"
                />
                <div className="flex-1">
                  <h1 className="text-4xl font-bold mb-2">{selectedMentor.name}</h1>
                  <p className="text-xl mb-2 text-indigo-100">{selectedMentor.specialization}</p>
                  <p className="text-indigo-200 mb-4">{selectedMentor.college}</p>
                  <div className="flex items-center space-x-6 flex-wrap">
                    <span className="flex items-center gap-2">
                      <Star size={18} className="fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{selectedMentor.rating}</span>
                      <span className="text-sm text-indigo-200">({selectedMentor.reviews} reviews)</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <CheckCircle size={18} />
                      {selectedMentor.sessions}+ Sessions
                    </span>
                    <span className="flex items-center gap-2">
                      <Users size={18} />
                      {selectedMentor.totalStudents}+ Students
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8">
              {/* Expertise Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-4">Expertise & Skills</h2>
                <div className="flex flex-wrap gap-3">
                  {selectedMentor.expertise.map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg font-semibold text-sm"
                    >
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pricing Section */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-6">Pricing</h2>
                
                {/* Per Minute/Session Pricing */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 text-gray-700">Session-Based Pricing</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {priceData.map((item, idx) => (
                      <div 
                        key={idx}
                        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-indigo-200 hover:shadow-lg transition"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-bold text-gray-800 text-lg">{item.duration}</h4>
                            <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                          </div>
                          <Clock size={20} className="text-indigo-600" />
                        </div>
                        <div className="pt-4 border-t border-indigo-200">
                          <p className="text-3xl font-bold text-indigo-600">₹{item.price}</p>
                          <p className="text-xs text-gray-500 mt-1">Per session</p>
                        </div>
                        <button className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition">
                          Book Session
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subscription Pricing */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700">Subscription Plans</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Weekly */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200 hover:shadow-lg transition">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-bold text-gray-800 text-lg">Weekly Plan</h4>
                          <p className="text-sm text-gray-600 mt-1">7 days unlimited access</p>
                        </div>
                        <Calendar size={20} className="text-green-600" />
                      </div>
                      <div className="pt-4 border-t border-green-200">
                        <p className="text-3xl font-bold text-green-600">₹{weeklyPrice}</p>
                        <p className="text-xs text-gray-500 mt-1">Per week</p>
                        <p className="text-xs text-green-700 font-semibold mt-2">💰 Save 20% vs hourly</p>
                      </div>
                      <button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition">
                        Subscribe Weekly
                      </button>
                    </div>

                    {/* Monthly */}
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-300 hover:shadow-lg transition relative overflow-hidden">
                      <div className="absolute -top-3 -right-3 bg-gradient-to-r from-indigo-600 to-pink-500 text-white px-4 py-1 rounded-full text-xs font-bold transform rotate-12">
                        BEST VALUE
                      </div>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-bold text-gray-800 text-lg">Monthly Plan</h4>
                          <p className="text-sm text-gray-600 mt-1">30 days unlimited access</p>
                        </div>
                        <Crown size={20} className="text-purple-600" />
                      </div>
                      <div className="pt-4 border-t border-purple-200">
                        <p className="text-3xl font-bold text-purple-600">₹{monthlyPrice}</p>
                        <p className="text-xs text-gray-500 mt-1">Per month</p>
                        <p className="text-xs text-purple-700 font-semibold mt-2">💰 Save 40% vs hourly</p>
                      </div>
                      <button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-2 rounded-lg transition">
                        Subscribe Monthly
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reviews Section */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Student Reviews</h2>
                <div className="space-y-4">
                  {[
                    { name: "Rahul K.", rating: 5, text: "Excellent mentor! Very helpful and patient. Cleared all my doubts." },
                    { name: "Priya S.", rating: 5, text: "Great guidance! Highly recommend booking sessions. Worth every penny!" },
                    { name: "Amit V.", rating: 4, text: "Very knowledgeable and takes time to explain concepts clearly." }
                  ].map((review, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-semibold text-gray-800">{review.name}</span>
                        <div className="flex gap-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700 text-sm">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <AuthModal />
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'mentors' && <MentorsPage />}
      {currentPage === 'profile' && <ProfilePage />}
    </div>
  );
};

export default App;

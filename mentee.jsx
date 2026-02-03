import React, { useState, useEffect } from 'react';
import { Search, Star, Calendar, Clock, Award, Filter, MessageCircle, User, LogOut, TrendingUp, CheckCircle, Zap, Crown, Bell, Video, Eye, Users, MessageSquare, Send, X } from 'lucide-react';

const MOCK_MENTORS = [
  {
    id: 1,
    name: "Bhuvan",
    specialization: "NEET Qualified - Pursuing MBBS",
    exam: "NEET",
    price10min: 25,
    price45min: 60,
    monthlyPrice: 499,
    rating: 4.9,
    reviews: 85,
    tagline: "MBBS Student at King George Medical University, Lucknow",
    image: "https://res.cloudinary.com/dlcfdp8c8/image/upload/v1770139576/WhatsApp_Image_2026-02-03_at_8.03.06_PM_zfrsa7.jpg",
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
    price45min: 120,
    monthlyPrice: 799,
    rating: 5.0,
    reviews: 120,
    tagline: "UPSC Rank Holder - Expert in Strategy & Answer Writing",
    image: "https://res.cloudinary.com/dlcfdp8c8/image/upload/v1770139675/WhatsApp_Image_2026-02-03_at_7.57.55_PM_yjvscp.jpg",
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
    price10min: 25,
    price45min: 60,
    monthlyPrice: 499,
    rating: 4.8,
    reviews: 95,
    tagline: "IIIT Hyderabad Student - JEE Expert",
    image: "https://res.cloudinary.com/dlcfdp8c8/image/upload/v1770139754/Screenshot_2026-02-03_220747_suhqip.png",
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
    price45min: 60,
    monthlyPrice: 399,
    rating: 4.9,
    reviews: 65,
    tagline: "CUET Topper at Jamia Millia Islamia",
    image: "https://res.cloudinary.com/dlcfdp8c8/image/upload/v1770139708/WhatsApp_Image_2026-02-03_at_7.56.33_PM_djas61.jpg",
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
    price45min: 79,
    monthlyPrice: 399,
    rating: 5.0,
    reviews: 450,
    tagline: "Mentored 500+ Students for Better Future",
    image: "https://res.cloudinary.com/dlcfdp8c8/image/upload/v1770139518/WhatsApp_Image_2026-02-03_at_7.56.03_PM_egvfyb.jpg",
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
    price45min: 130,
    monthlyPrice: 599,
    rating: 5.0,
    reviews: 185,
    tagline: "Software Engineer at Bangalore - LPU Alumni",
    image: "https://res.cloudinary.com/dlcfdp8c8/image/upload/v1770139754/Screenshot_2026-02-03_220747_suhqip.png",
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
    price45min: 130,
    monthlyPrice: 599,
    rating: 5.0,
    reviews: 192,
    tagline: "Software Engineer at Bangalore - LPU Alumni",
    image: "https://res.cloudinary.com/dlcfdp8c8/image/upload/v1770139629/WhatsApp_Image_2026-02-03_at_8.02.15_PM_ozhavp.jpg",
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

  // Auto-reply from mentor (simulated backend)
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

  const ChatModal = () => {
    if (!chatMentor) return null;
    const chatMessages = messages[chatMentor.id] || [];

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl w-full max-w-2xl h-[600px] flex flex-col shadow-2xl">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src={chatMentor.image} alt={chatMentor.name} className="w-12 h-12 rounded-full border-2 border-white" />
              <div className="text-white">
                <h3 className="font-bold">{chatMentor.name}</h3>
                <p className="text-sm opacity-90">{chatMentor.specialization}</p>
              </div>
            </div>
            <button onClick={() => setShowChatModal(false)} className="text-white hover:bg-white/20 p-2 rounded-lg">
              <X size={24} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            {chatMessages.length === 0 ? (
              <div className="text-center text-gray-500 mt-10">
                <MessageCircle size={48} className="mx-auto mb-4 text-gray-300" />
                <p>Start a conversation with {chatMentor.name}</p>
                <p className="text-sm mt-2">Ask about exam strategies, doubts, or book a session!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${msg.sender === 'user'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                      : 'bg-white border border-gray-200 text-gray-800'
                      }`}>
                      <p className="text-sm">{msg.text}</p>
                      <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-indigo-200' : 'text-gray-500'}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t bg-white rounded-b-2xl">
            <div className="flex space-x-2">
              <input
                type="text"
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <button
                onClick={sendMessage}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-3 rounded-xl hover:shadow-lg transition-all"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const BookingModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-green-600" size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
          <p className="text-gray-600">Your session with {selectedMentor?.name} has been booked.</p>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Mentor:</span>
            <span className="font-semibold">{selectedMentor?.name}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Date:</span>
            <span className="font-semibold">Tomorrow, 10:00 AM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Duration:</span>
            <span className="font-semibold">45 minutes</span>
          </div>
        </div>

        <button
          onClick={() => setBookingConfirmed(false)}
          className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white py-3 rounded-xl font-semibold"
        >
          Got It!
        </button>
      </div>
    </div>
  );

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

              <div className="flex flex-wrap gap-2 mb-4">
                {mentor.expertise.slice(0, 2).map((skill, idx) => (
                  <span key={idx} className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs">{skill}</span>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>10 min</span>
                  <span className="font-bold">₹{mentor.price10min}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>45 min</span>
                  <span className="font-bold">₹{mentor.price45min}</span>
                </div>
                <div className="flex justify-between bg-gradient-to-r from-indigo-50 to-purple-50 p-2 rounded-lg">
                  <span className="text-sm font-semibold flex items-center"><Crown size={14} className="mr-1 text-yellow-500" />Monthly</span>
                  <span className="font-bold text-indigo-600">₹{mentor.monthlyPrice}/mo</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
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
                  View Profile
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
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <button onClick={() => setCurrentPage('mentors')} className="mb-6 text-indigo-600 hover:underline">← Back</button>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-8 text-white">
              <div className="flex items-start space-x-6">
                <img src={selectedMentor.image} alt={selectedMentor.name} className="w-32 h-32 rounded-2xl border-4 border-white shadow-lg" />
                <div>
                  <h1 className="text-3xl font-bold mb-2">{selectedMentor.name}</h1>
                  <p className="text-xl mb-3">{selectedMentor.specialization}</p>
                  <p className="text-indigo-100 mb-3">{selectedMentor.college}</p>
                  <div className="flex items-center space-x-6 flex-wrap">
                    <span><Star size={18} className="inline mr-1 fill-yellow-400 text-yellow-400" />{selectedMentor.rating}</span>
                    <span><CheckCircle size={18} className="inline mr-1" />{selectedMentor.sessions}+ Sessions</span>
                    <span><Users size={18} className="inline mr-1" />{selectedMentor.totalStudents}+ Students</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold mb-4">My Expertise</h2>
                <div className="flex flex-wrap gap-3 mb-8">
                  {selectedMentor.expertise.map((skill, idx) => (
                    <span key={idx} className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg font-medium">{skill}</span>
                  ))}
                </div>

                <h2 className="text-2xl font-bold mb-4">Reviews</h2>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">Rahul K.</span>
                      <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />)}</div>
                    </div>
                    <p className="text-gray-700">Excellent mentor! Very helpful and patient.</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">Priya S.</span>
                      <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />)}</div>
                    </div>
                    <p className="text-gray-700">Great guidance! Highly recommend booking sessions.</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6">
                <h3 className="text-2xl font-bold mb-6">Choose Plan</h3>
                <div className="space-y-4 mb-6">
                  <div className="bg-white rounded-lg p-4 hover:shadow-md transition cursor-pointer">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">10 min</span>
                      <span className="text-xl font-bold text-indigo-600">₹{selectedMentor.price10min}</span>
                    </div>
                    <p className="text-sm text-gray-600">Quick doubts</p>
                  </div
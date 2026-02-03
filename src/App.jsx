
import {  Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Feed from "./pages/Feed";
import Jobs from "./pages/Jobs";
import Events from "./pages/Events";
import AdminDashboard from "./pages/AdminDashboard";
import Home from "./pages/Home";
import DummyPage from "./pages/DummyPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ResumeUpload from "./pages/ResumeUpload";
import Chats from "./pages/Chats";
import ReferralSystem from "./pages/ReferralSystem";
import Announcements from "./pages/Announcements";
import Guidance from "./pages/Guidance";
import Posts from "./pages/Posts";
import BatchAlumni from "./pages/BatchAlumni";





function App() {
  return (
    
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>}/>

        <Route path="/resume" element={<ProtectedRoute><ResumeUpload /></ProtectedRoute>} />
        <Route path="/chats" element={<ProtectedRoute><Chats /></ProtectedRoute>} />
        <Route path="/referrals" element={<ProtectedRoute><ReferralSystem /></ProtectedRoute>} />
        <Route path="/events" element={<ProtectedRoute><Events /></ProtectedRoute>} />
        <Route path="/announcements" element={<ProtectedRoute><Announcements /></ProtectedRoute>} />
        <Route path="/guidance" element={<ProtectedRoute><Guidance /></ProtectedRoute>} />
        <Route path="/posts" element={<ProtectedRoute><Posts /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/batch-alumni" element={<ProtectedRoute><BatchAlumni /></ProtectedRoute>} />


        
      </Routes>
   
  );
}

export default App;

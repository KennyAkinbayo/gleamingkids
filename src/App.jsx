import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Learning from "./pages/Learning";
import MathematicsLessons from "./pages/MathematicsLessons";
import MathematicsQuestions from "./pages/MathematicsQuestions";
import MathematicsPractice from "./pages/MathematicsPractice";
import CodingLessons from "./pages/CodingLessons";
import CodingQuestions from "./pages/CodingQuestions";
import CodingPractice from "./pages/CodingPractice";
import BrainGamesLessons from "./pages/BrainGamesLessons";
import BrainGamesQuestions from "./pages/BrainGamesQuestions";
import BrainGamesPractice from "./pages/BrainGamesPractice";
import Books from "./pages/Books";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

import { AuthProvider } from "./context/AuthContext";


function App() {
  return (
    <AuthProvider>
  <BrowserRouter>
      <div className="min-h-screen flex flex-col">

        <Navbar />

        <div className="flex-1">
          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/learning" element={
              <ProtectedRoute><Learning /></ProtectedRoute>
            } />

            <Route path="/learning/mathematics" element={
              <ProtectedRoute><MathematicsLessons /></ProtectedRoute>
            } />

            <Route path="/learning/mathematics/:lessonId" element={
              <ProtectedRoute><MathematicsQuestions /></ProtectedRoute>
            } />

            <Route path="/learning/mathematics/:lessonId/practice" element={
              <ProtectedRoute><MathematicsPractice /></ProtectedRoute>
            } />

            <Route path="/learning/coding" element={
              <ProtectedRoute><CodingLessons /></ProtectedRoute>
            } />
            
            <Route path="/learning/brain-games" element={
  <ProtectedRoute><BrainGamesLessons /></ProtectedRoute>
} />

<Route path="/learning/brain-games/:lessonId" element={
  <ProtectedRoute><BrainGamesQuestions /></ProtectedRoute>
} /> 
    <Route path="/learning/brain-games/:lessonId/practice" element={
  <ProtectedRoute><BrainGamesPractice /></ProtectedRoute>
} />

            <Route path="/learning/coding/:lessonId" element={
              <ProtectedRoute><CodingQuestions /></ProtectedRoute>
            } />

            <Route path="/learning/coding/:lessonId/practice" element={
              <ProtectedRoute><CodingPractice /></ProtectedRoute>
            } />

            <Route path="/books" element={<Books />} />

            <Route path="/about" element={<About />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/dashboard" element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>}
                  />

            

            <Route path="*" element={<NotFound />} />

          </Routes>
        </div>

        <Footer />

      </div>
      </BrowserRouter>
     </AuthProvider>
  );
}

export default App;
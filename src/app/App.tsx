import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { useState } from 'react';
import LandingPage from './components/LandingPage';
import SignUpPage from './components/SignUpPage';
import MealAnalysisInput from './components/MealAnalysisInput';
import MealFeedbackView from './components/MealFeedbackView';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/signup" element={<SignUpPage setIsLoggedIn={setIsLoggedIn} />} />
        <Route
          path="/meal-analysis"
          element={isLoggedIn ? <MealAnalysisInput /> : <Navigate to="/" />}
        />
        <Route
          path="/meal-feedback"
          element={isLoggedIn ? <MealFeedbackView /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

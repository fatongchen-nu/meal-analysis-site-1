import { useState } from 'react';
import { useNavigate } from 'react-router';
import Navigation from './Navigation';

interface LandingPageProps {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
}

export default function LandingPage({ isLoggedIn, setIsLoggedIn }: LandingPageProps) {
  const navigate = useNavigate();
  const [showSignIn, setShowSignIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication
    if (username && password) {
      setIsLoggedIn(true);
      navigate('/meal-analysis');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navigation username={username || 'User'} onLogout={handleLogout} />

        <main className="flex-1 flex flex-col items-center justify-center p-8 bg-secondary/30">
          <div className="max-w-2xl w-full space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-primary">Welcome back, {username || 'User'}!</h2>
              <p className="text-muted-foreground">Ready to find your next meal?</p>
            </div>

            <div className="grid gap-4">
              <button
                onClick={() => navigate('/meal-analysis')}
                className="w-full p-6 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
              >
                Start Meal Analysis
              </button>

              <div className="border border-border rounded-lg p-6">
                <h3 className="mb-4">Your Profile</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p>Dietary Restrictions: None set</p>
                  <p>Budget: Not specified</p>
                  <p>Dining Halls: All available</p>
                </div>
              </div>

              <div className="border border-border rounded-lg p-6">
                <h3 className="mb-4">Recent History</h3>
                <p className="text-muted-foreground">No meal history yet</p>
              </div>

              <div className="border border-border rounded-lg p-6">
                <h3 className="mb-4">Favorite Meals</h3>
                <p className="text-muted-foreground">No favorites saved</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary to-[#2D1457] flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8 bg-white rounded-xl p-8 shadow-2xl">
        <div className="text-center space-y-2">
          <h1 className="text-primary">Dining Hall Meal Planner</h1>
          <p className="text-muted-foreground">
            Get personalized meal recommendations from Northwestern dining halls
          </p>
        </div>

        {!showSignIn ? (
          <div className="space-y-4">
            <button
              onClick={() => setShowSignIn(true)}
              className="w-full p-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
            >
              Sign In
            </button>

            <button
              onClick={() => navigate('/signup')}
              className="w-full p-4 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80"
            >
              Sign Up
            </button>

            <button
              className="w-full p-4 text-muted-foreground border border-border rounded-lg hover:bg-muted/50"
            >
              Forgot Password?
            </button>
          </div>
        ) : (
          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="username" className="block">Username</label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 bg-input-background rounded-lg border border-border"
                placeholder="Enter your username"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-input-background rounded-lg border border-border"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full p-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
            >
              Sign In
            </button>

            <button
              type="button"
              onClick={() => setShowSignIn(false)}
              className="w-full p-4 text-muted-foreground border border-border rounded-lg hover:bg-muted/50"
            >
              Back
            </button>

            <button
              type="button"
              className="w-full text-muted-foreground hover:text-foreground"
            >
              Forgot Password?
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

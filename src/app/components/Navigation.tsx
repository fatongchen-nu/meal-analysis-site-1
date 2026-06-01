import { useNavigate, useLocation } from 'react-router';

interface NavigationProps {
  username?: string;
  onLogout?: () => void;
}

export default function Navigation({ username, onLogout }: NavigationProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="border-b border-border bg-primary">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button
              onClick={() => navigate('/')}
              className="hover:opacity-90 transition-opacity"
            >
              <h2 className="text-primary-foreground">Dining Hall Meal Planner</h2>
            </button>

            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => navigate('/')}
                className={`transition-colors ${
                  isActive('/') ? 'text-white font-medium' : 'text-white/80 hover:text-white'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => navigate('/meal-analysis')}
                className={`transition-colors ${
                  isActive('/meal-analysis') ? 'text-white font-medium' : 'text-white/80 hover:text-white'
                }`}
              >
                Find Meals
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {username && (
              <span className="text-white/90">
                {username}
              </span>
            )}
            {onLogout && (
              <button
                onClick={onLogout}
                className="px-4 py-2 bg-white text-primary rounded-lg hover:bg-white/90 transition-colors font-medium"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

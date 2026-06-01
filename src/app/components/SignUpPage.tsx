import { useState } from 'react';
import { useNavigate } from 'react-router';

interface SignUpPageProps {
  setIsLoggedIn: (value: boolean) => void;
}

export default function SignUpPage({ setIsLoggedIn }: SignUpPageProps) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    dietaryRestrictions: [] as string[],
    budget: '',
    diningHalls: [] as string[],
    favoriteMeals: [] as string[],
    priorities: {
      budget: 5,
      health: 5,
      time: 5,
      taste: 5
    }
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const dietaryOptions = [
    'Vegetarian',
    'Vegan',
    'Gluten-Free',
    'Dairy-Free',
    'Nut Allergy',
    'Halal',
    'Kosher'
  ];

  const diningOptions = {
    evanstonDiningHalls: [
      'Allison Dining Commons',
      'Sargent Dining Commons',
      'Foster Walker Plex East',
      'Foster Walker Plex West',
      'Elder Dining Commons'
    ],
    evanstonNorris: [
      '847 Burger',
      'Buen Dia',
      'Chicken & Boba',
      'Forno Pizza Co.',
      'Shake Smart',
      'Starbucks (Norris)',
      'The Market at Norris',
      'Wildcat Deli'
    ],
    evanstonRetail: [
      'The Market at Foster Walker',
      'The Market at Lisa\'s',
      'Protein Bar',
      'Tech Express'
    ],
    evanstonLateNight: [
      'Fran\'s Cafe',
      'Lisa\'s Cafe'
    ],
    evanstonCoffee: [
      'Backlot at Kresge Cafe',
      'Cafe Coralie',
      'Reprise Coffee at Cafe Bergson'
    ],
    chicagoDining: [
      'Harry\'s Cafe',
      'SLICE Pizzeria',
      'Starbucks | Searle Medical Research Center'
    ]
  };

  const defaultFavoriteMeals = [
    'Grilled Chicken',
    'Pasta',
    'Pizza',
    'Burgers',
    'Salads',
    'Sandwiches',
    'Stir-Fry',
    'Tacos',
    'Rice Bowls',
    'Soup',
    'Vegetarian Entrees',
    'Fish/Seafood',
    'Breakfast Items',
    'Wraps',
    'Noodles'
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }

    if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoggedIn(true);
      navigate('/meal-analysis');
    }
  };

  const toggleSelection = (array: string[], item: string) => {
    if (array.includes(item)) {
      return array.filter(i => i !== item);
    }
    return [...array, item];
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto py-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <h1>Create Account</h1>
            <p className="text-muted-foreground">
              Set up your profile to get personalized meal recommendations
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username */}
            <div className="space-y-2">
              <label htmlFor="username">Username *</label>
              <input
                id="username"
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full p-3 bg-input-background rounded-lg border border-border"
                placeholder="Choose a unique username"
                required
              />
              {errors.username && (
                <p className="text-destructive">{errors.username}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label htmlFor="password">Password *</label>
              <input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full p-3 bg-input-background rounded-lg border border-border"
                placeholder="Min 8 chars, uppercase, lowercase, number"
                required
              />
              {errors.password && (
                <p className="text-destructive">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label htmlFor="confirmPassword">Confirm Password *</label>
              <input
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full p-3 bg-input-background rounded-lg border border-border"
                placeholder="Re-enter your password"
                required
              />
              {errors.confirmPassword && (
                <p className="text-destructive">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Priority Ratings */}
            <div className="space-y-4">
              <div>
                <label>Rate Your Priorities (1-10)</label>
                <p className="text-muted-foreground">
                  Help us understand what matters most to you when selecting meals
                </p>
              </div>

              {/* Budget Priority */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="priority-budget">Budget</label>
                  <span className="text-primary font-medium">{formData.priorities.budget}</span>
                </div>
                <input
                  id="priority-budget"
                  type="range"
                  min="1"
                  max="10"
                  value={formData.priorities.budget}
                  onChange={(e) => setFormData({
                    ...formData,
                    priorities: { ...formData.priorities, budget: parseInt(e.target.value) }
                  })}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-muted-foreground">
                  <span>Not Important</span>
                  <span>Very Important</span>
                </div>
              </div>

              {/* Health Priority */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="priority-health">Health</label>
                  <span className="text-primary font-medium">{formData.priorities.health}</span>
                </div>
                <input
                  id="priority-health"
                  type="range"
                  min="1"
                  max="10"
                  value={formData.priorities.health}
                  onChange={(e) => setFormData({
                    ...formData,
                    priorities: { ...formData.priorities, health: parseInt(e.target.value) }
                  })}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-muted-foreground">
                  <span>Not Important</span>
                  <span>Very Important</span>
                </div>
              </div>

              {/* Time Priority */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="priority-time">Time</label>
                  <span className="text-primary font-medium">{formData.priorities.time}</span>
                </div>
                <input
                  id="priority-time"
                  type="range"
                  min="1"
                  max="10"
                  value={formData.priorities.time}
                  onChange={(e) => setFormData({
                    ...formData,
                    priorities: { ...formData.priorities, time: parseInt(e.target.value) }
                  })}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-muted-foreground">
                  <span>Not Important</span>
                  <span>Very Important</span>
                </div>
              </div>

              {/* Taste Priority */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="priority-taste">Taste</label>
                  <span className="text-primary font-medium">{formData.priorities.taste}</span>
                </div>
                <input
                  id="priority-taste"
                  type="range"
                  min="1"
                  max="10"
                  value={formData.priorities.taste}
                  onChange={(e) => setFormData({
                    ...formData,
                    priorities: { ...formData.priorities, taste: parseInt(e.target.value) }
                  })}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-muted-foreground">
                  <span>Not Important</span>
                  <span>Very Important</span>
                </div>
              </div>
            </div>

            {/* Favorite Meals */}
            <div className="space-y-2">
              <label>Favorite Meal Types (Optional)</label>
              <p className="text-muted-foreground">
                Select meal types you enjoy to help our recommendation system personalize your options
              </p>
              <div className="grid grid-cols-2 gap-2">
                {defaultFavoriteMeals.map((meal) => (
                  <label
                    key={meal}
                    className="flex items-center gap-2 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50"
                  >
                    <input
                      type="checkbox"
                      checked={formData.favoriteMeals.includes(meal)}
                      onChange={() => setFormData({
                        ...formData,
                        favoriteMeals: toggleSelection(formData.favoriteMeals, meal)
                      })}
                      className="w-4 h-4"
                    />
                    <span>{meal}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Dietary Restrictions */}
            <div className="space-y-2">
              <label>Dietary Restrictions (Optional)</label>
              <div className="grid grid-cols-2 gap-2">
                {dietaryOptions.map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-2 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50"
                  >
                    <input
                      type="checkbox"
                      checked={formData.dietaryRestrictions.includes(option)}
                      onChange={() => setFormData({
                        ...formData,
                        dietaryRestrictions: toggleSelection(formData.dietaryRestrictions, option)
                      })}
                      className="w-4 h-4"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div className="space-y-2">
              <label htmlFor="budget">Budget per Meal (Optional)</label>
              <input
                id="budget"
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full p-3 bg-input-background rounded-lg border border-border"
                placeholder="e.g., 12"
                min="0"
                step="0.5"
              />
            </div>

            {/* Dining Locations */}
            <div className="space-y-4">
              <label>Favorite Dining Locations (Optional)</label>

              {/* Evanston Dining Halls */}
              <div className="space-y-2">
                <h4 className="text-primary font-medium">Evanston - Dining Halls</h4>
                <div className="space-y-2">
                  {diningOptions.evanstonDiningHalls.map((hall) => (
                    <label
                      key={hall}
                      className="flex items-center gap-2 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50"
                    >
                      <input
                        type="checkbox"
                        checked={formData.diningHalls.includes(hall)}
                        onChange={() => setFormData({
                          ...formData,
                          diningHalls: toggleSelection(formData.diningHalls, hall)
                        })}
                        className="w-4 h-4"
                      />
                      <span>{hall}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Evanston Norris */}
              <div className="space-y-2">
                <h4 className="text-muted-foreground">Evanston - Norris Center</h4>
                <div className="space-y-2">
                  {diningOptions.evanstonNorris.map((location) => (
                    <label
                      key={location}
                      className="flex items-center gap-2 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50"
                    >
                      <input
                        type="checkbox"
                        checked={formData.diningHalls.includes(location)}
                        onChange={() => setFormData({
                          ...formData,
                          diningHalls: toggleSelection(formData.diningHalls, location)
                        })}
                        className="w-4 h-4"
                      />
                      <span>{location}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Evanston Retail */}
              <div className="space-y-2">
                <h4 className="text-muted-foreground">Evanston - Retail Locations</h4>
                <div className="space-y-2">
                  {diningOptions.evanstonRetail.map((location) => (
                    <label
                      key={location}
                      className="flex items-center gap-2 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50"
                    >
                      <input
                        type="checkbox"
                        checked={formData.diningHalls.includes(location)}
                        onChange={() => setFormData({
                          ...formData,
                          diningHalls: toggleSelection(formData.diningHalls, location)
                        })}
                        className="w-4 h-4"
                      />
                      <span>{location}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Evanston Late Night */}
              <div className="space-y-2">
                <h4 className="text-muted-foreground">Evanston - Late Night</h4>
                <div className="space-y-2">
                  {diningOptions.evanstonLateNight.map((location) => (
                    <label
                      key={location}
                      className="flex items-center gap-2 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50"
                    >
                      <input
                        type="checkbox"
                        checked={formData.diningHalls.includes(location)}
                        onChange={() => setFormData({
                          ...formData,
                          diningHalls: toggleSelection(formData.diningHalls, location)
                        })}
                        className="w-4 h-4"
                      />
                      <span>{location}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Evanston Coffee */}
              <div className="space-y-2">
                <h4 className="text-muted-foreground">Evanston - Coffee Shops</h4>
                <div className="space-y-2">
                  {diningOptions.evanstonCoffee.map((location) => (
                    <label
                      key={location}
                      className="flex items-center gap-2 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50"
                    >
                      <input
                        type="checkbox"
                        checked={formData.diningHalls.includes(location)}
                        onChange={() => setFormData({
                          ...formData,
                          diningHalls: toggleSelection(formData.diningHalls, location)
                        })}
                        className="w-4 h-4"
                      />
                      <span>{location}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Chicago Dining */}
              <div className="space-y-2">
                <h4 className="text-primary font-medium">Chicago - Dining</h4>
                <div className="space-y-2">
                  {diningOptions.chicagoDining.map((location) => (
                    <label
                      key={location}
                      className="flex items-center gap-2 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50"
                    >
                      <input
                        type="checkbox"
                        checked={formData.diningHalls.includes(location)}
                        onChange={() => setFormData({
                          ...formData,
                          diningHalls: toggleSelection(formData.diningHalls, location)
                        })}
                        className="w-4 h-4"
                      />
                      <span>{location}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex-1 p-4 border border-border rounded-lg hover:bg-muted/50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 p-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
              >
                Create Account
              </button>
            </div>

            <p className="text-center text-muted-foreground">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-primary hover:underline"
              >
                Sign in here
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

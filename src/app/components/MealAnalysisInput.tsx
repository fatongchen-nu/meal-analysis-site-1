import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import Navigation from './Navigation';
import { getAllMenus, refreshMenus, DiningHallMenu } from '../services/menuService';
import { getMealImage } from '../services/imageService';

export default function MealAnalysisInput() {
  const navigate = useNavigate();
  const [selectedHalls, setSelectedHalls] = useState<string[]>([]);
  const [favorites, setFavorites] = useState([
    'Grilled Chicken Salad',
    'Veggie Burger with Fries',
    'Pasta Primavera'
  ]);
  const [showEditFavorites, setShowEditFavorites] = useState(false);
  const [menus, setMenus] = useState<Record<string, DiningHallMenu>>({});
  const [isLoadingMenus, setIsLoadingMenus] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [favoriteImages, setFavoriteImages] = useState<Record<string, string>>({});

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

  // Load menus on component mount
  useEffect(() => {
    loadMenus();
    loadFavoriteImages();
  }, []);

  const loadFavoriteImages = async () => {
    const images: Record<string, string> = {};
    for (const favorite of favorites) {
      images[favorite] = await getMealImage(favorite);
    }
    setFavoriteImages(images);
  };

  const loadMenus = async () => {
    setIsLoadingMenus(true);
    try {
      const menusData = await getAllMenus();
      setMenus(menusData);
    } catch (error) {
      // Silently handle errors, mock data is already loaded
      setMenus({});
    } finally {
      setIsLoadingMenus(false);
    }
  };

  const handleRefreshMenus = async () => {
    setIsRefreshing(true);
    try {
      const success = await refreshMenus();
      await loadMenus(); // Reload data regardless

      if (success) {
        alert('Menus refreshed successfully!');
      } else {
        alert('Backend not deployed yet. Using mock data. Deploy the Supabase Edge Function from Make settings to enable real menu scraping.');
      }
    } catch (error) {
      await loadMenus(); // Fallback to mock data
      alert('Using mock menu data. Deploy the Supabase Edge Function to enable live updates.');
    } finally {
      setIsRefreshing(false);
    }
  };

  const toggleHall = (hall: string) => {
    if (selectedHalls.includes(hall)) {
      setSelectedHalls(selectedHalls.filter(h => h !== hall));
    } else {
      setSelectedHalls([...selectedHalls, hall]);
    }
  };

  const handleWheelOfFortune = () => {
    // Mock random selection from all dining locations
    const allLocations = [
      ...diningOptions.evanstonDiningHalls,
      ...diningOptions.evanstonNorris,
      ...diningOptions.evanstonRetail,
      ...diningOptions.evanstonLateNight,
      ...diningOptions.evanstonCoffee,
      ...diningOptions.chicagoDining
    ];
    const randomLocation = allLocations[Math.floor(Math.random() * allLocations.length)];
    setSelectedHalls([randomLocation]);
    setTimeout(() => {
      navigate('/meal-feedback');
    }, 1000);
  };

  const handleStartAnalysis = () => {
    if (selectedHalls.length === 0) {
      alert('Please select at least one dining location');
      return;
    }
    navigate('/meal-feedback');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-4xl mx-auto p-8 space-y-8">
        {/* Menu Status */}
        <section className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <p className="font-medium">Today's Menus</p>
              <p className="text-muted-foreground">
                {isLoadingMenus ? 'Loading...' : `${Object.keys(menus).length} dining halls available`}
              </p>
            </div>
            <button
              onClick={handleRefreshMenus}
              disabled={isRefreshing}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50"
            >
              {isRefreshing ? 'Refreshing...' : 'Refresh Menus'}
            </button>
          </div>

          {Object.keys(menus).length === 3 && (
            <div className="p-3 bg-secondary border border-primary/20 rounded-lg text-sm">
              <p className="text-primary font-medium mb-1">ℹ️ Using Mock Data</p>
              <p className="text-muted-foreground">
                Deploy the Supabase Edge Function from Make settings to enable real-time menu scraping from Northwestern's Dine on Campus website.
              </p>
            </div>
          )}
        </section>

        {/* Dining Location Selection */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2>Select Dining Locations</h2>
            <button
              onClick={handleWheelOfFortune}
              className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/80 flex items-center gap-2"
            >
              <span>🎰</span>
              Wheel of Fortune
            </button>
          </div>

          {/* Evanston Dining Halls */}
          <div className="space-y-3">
            <h3 className="text-primary">Evanston - Dining Halls</h3>
            <div className="grid gap-3">
              {diningOptions.evanstonDiningHalls.map((hall) => (
                <label
                  key={hall}
                  className={`
                    flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors
                    ${selectedHalls.includes(hall)
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:bg-muted/50'}
                  `}
                >
                  <input
                    type="checkbox"
                    checked={selectedHalls.includes(hall)}
                    onChange={() => toggleHall(hall)}
                    className="w-5 h-5"
                  />
                  <span>{hall}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Evanston Norris Center */}
          <div className="space-y-3">
            <h3>Evanston - Norris Center</h3>
            <div className="grid gap-3">
              {diningOptions.evanstonNorris.map((location) => (
                <label
                  key={location}
                  className={`
                    flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors
                    ${selectedHalls.includes(location)
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:bg-muted/50'}
                  `}
                >
                  <input
                    type="checkbox"
                    checked={selectedHalls.includes(location)}
                    onChange={() => toggleHall(location)}
                    className="w-5 h-5"
                  />
                  <span>{location}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Evanston Retail */}
          <div className="space-y-3">
            <h3>Evanston - Retail Locations</h3>
            <div className="grid gap-3">
              {diningOptions.evanstonRetail.map((location) => (
                <label
                  key={location}
                  className={`
                    flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors
                    ${selectedHalls.includes(location)
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:bg-muted/50'}
                  `}
                >
                  <input
                    type="checkbox"
                    checked={selectedHalls.includes(location)}
                    onChange={() => toggleHall(location)}
                    className="w-5 h-5"
                  />
                  <span>{location}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Evanston Late Night */}
          <div className="space-y-3">
            <h3>Evanston - Late Night</h3>
            <div className="grid gap-3">
              {diningOptions.evanstonLateNight.map((location) => (
                <label
                  key={location}
                  className={`
                    flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors
                    ${selectedHalls.includes(location)
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:bg-muted/50'}
                  `}
                >
                  <input
                    type="checkbox"
                    checked={selectedHalls.includes(location)}
                    onChange={() => toggleHall(location)}
                    className="w-5 h-5"
                  />
                  <span>{location}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Evanston Coffee */}
          <div className="space-y-3">
            <h3>Evanston - Coffee Shops</h3>
            <div className="grid gap-3">
              {diningOptions.evanstonCoffee.map((location) => (
                <label
                  key={location}
                  className={`
                    flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors
                    ${selectedHalls.includes(location)
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:bg-muted/50'}
                  `}
                >
                  <input
                    type="checkbox"
                    checked={selectedHalls.includes(location)}
                    onChange={() => toggleHall(location)}
                    className="w-5 h-5"
                  />
                  <span>{location}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Chicago Dining */}
          <div className="space-y-3">
            <h3 className="text-primary">Chicago - Dining</h3>
            <div className="grid gap-3">
              {diningOptions.chicagoDining.map((location) => (
                <label
                  key={location}
                  className={`
                    flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors
                    ${selectedHalls.includes(location)
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:bg-muted/50'}
                  `}
                >
                  <input
                    type="checkbox"
                    checked={selectedHalls.includes(location)}
                    onChange={() => toggleHall(location)}
                    className="w-5 h-5"
                  />
                  <span>{location}</span>
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* Favorites Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2>Favorite Meals</h2>
            <button
              onClick={() => setShowEditFavorites(!showEditFavorites)}
              className="px-4 py-2 border border-border rounded-lg hover:bg-muted/50"
            >
              {showEditFavorites ? 'Done' : 'Edit'}
            </button>
          </div>

          {favorites.length === 0 ? (
            <div className="border border-dashed border-border rounded-lg p-8 text-center">
              <p className="text-muted-foreground">No favorite meals saved yet</p>
              <p className="text-muted-foreground">Add favorites from your meal history</p>
            </div>
          ) : (
            <div className="grid gap-3">
              {favorites.map((favorite, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-3 border border-border rounded-lg hover:bg-muted/30 transition-colors"
                >
                  {favoriteImages[favorite] && (
                    <img
                      src={favoriteImages[favorite]}
                      alt={favorite}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                  )}
                  <span className="flex-1">{favorite}</span>
                  {showEditFavorites && (
                    <button
                      onClick={() => {
                        setFavorites(favorites.filter((_, i) => i !== index));
                        const newImages = { ...favoriteImages };
                        delete newImages[favorite];
                        setFavoriteImages(newImages);
                      }}
                      className="px-3 py-1 text-destructive border border-destructive rounded hover:bg-destructive/10"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Additional Parameters */}
        <section className="space-y-4">
          <h2>Today's Preferences (Optional)</h2>
          <div className="grid gap-4">
            <div className="space-y-2">
              <label htmlFor="mealType">Meal Type</label>
              <select
                id="mealType"
                className="w-full p-3 bg-input-background rounded-lg border border-border"
              >
                <option value="">Any</option>
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="cuisine">Preferred Cuisine</label>
              <select
                id="cuisine"
                className="w-full p-3 bg-input-background rounded-lg border border-border"
              >
                <option value="">Any</option>
                <option value="american">American</option>
                <option value="asian">Asian</option>
                <option value="italian">Italian</option>
                <option value="mexican">Mexican</option>
                <option value="mediterranean">Mediterranean</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="protein">Protein Preference</label>
              <select
                id="protein"
                className="w-full p-3 bg-input-background rounded-lg border border-border"
              >
                <option value="">Any</option>
                <option value="chicken">Chicken</option>
                <option value="beef">Beef</option>
                <option value="fish">Fish</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="vegan">Vegan</option>
              </select>
            </div>
          </div>
        </section>

        {/* Start Analysis Button */}
        <button
          onClick={handleStartAnalysis}
          className="w-full p-6 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
        >
          Start Meal Analysis
        </button>
      </main>
    </div>
  );
}

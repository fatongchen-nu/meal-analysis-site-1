import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import Navigation from './Navigation';
import { getMealImage } from '../services/imageService';
import { type Allergen } from '../utils/allergens';
import AllergenBadge from './AllergenBadge';
import AllergenInfo from './AllergenInfo';

export default function MealFeedbackView() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [selectedMeal, setSelectedMeal] = useState<number | null>(null);
  const [rating, setRating] = useState(0);
  const [notes, setNotes] = useState('');
  const [mealImages, setMealImages] = useState<Record<number, string>>({});

  const mealOptions = [
    {
      id: 1,
      name: 'Grilled Chicken Bowl',
      diningHall: 'Allison Dining Commons',
      items: [
        'Grilled Chicken Breast',
        'Brown Rice',
        'Roasted Vegetables',
        'Side Salad'
      ],
      ingredients: [
        'Chicken breast',
        'Brown rice',
        'Bell peppers',
        'Zucchini',
        'Carrots',
        'Olive oil',
        'Mixed greens',
        'Cherry tomatoes',
        'Cucumber',
        'Balsamic vinaigrette'
      ],
      allergens: [
        'None'
      ],
      dietaryTags: ['Gluten-Free', 'Dairy-Free'],
      nutrition: {
        calories: 520,
        protein: '42g',
        carbs: '58g',
        fat: '12g'
      },
      matchScore: 92
    },
    {
      id: 2,
      name: 'Mediterranean Pasta',
      diningHall: 'Sargent Dining Commons',
      items: [
        'Whole Wheat Pasta',
        'Cherry Tomatoes',
        'Feta Cheese',
        'Olives',
        'Spinach'
      ],
      ingredients: [
        'Whole wheat penne pasta',
        'Cherry tomatoes',
        'Feta cheese',
        'Kalamata olives',
        'Baby spinach',
        'Garlic',
        'Olive oil',
        'Fresh basil',
        'Red onion',
        'Lemon juice'
      ],
      allergens: [
        'Wheat (Gluten)',
        'Milk (Dairy)'
      ],
      dietaryTags: ['Vegetarian'],
      nutrition: {
        calories: 480,
        protein: '18g',
        carbs: '72g',
        fat: '14g'
      },
      matchScore: 88
    }
  ];

  useEffect(() => {
    if (isAnalyzing) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsAnalyzing(false);
            return 100;
          }
          return prev + 10;
        });
      }, 200);

      return () => clearInterval(interval);
    }
  }, [isAnalyzing]);

  // Load meal images when analysis is complete
  useEffect(() => {
    if (!isAnalyzing && Object.keys(mealImages).length === 0) {
      const loadImages = async () => {
        const images: Record<number, string> = {};
        for (const meal of mealOptions) {
          images[meal.id] = await getMealImage(meal.name);
        }
        setMealImages(images);
      };
      loadImages();
    }
  }, [isAnalyzing]);

  const handleSubmitFeedback = () => {
    if (selectedMeal === null) {
      alert('Please select a meal option');
      return;
    }
    if (rating === 0) {
      alert('Please provide a rating');
      return;
    }
    // Mock feedback submission
    alert('Feedback submitted successfully!');
    navigate('/');
  };

  if (isAnalyzing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-md w-full space-y-6">
          <div className="text-center space-y-2">
            <h2>Analyzing Meal Options...</h2>
            <p className="text-muted-foreground">
              Searching dining halls and matching your preferences
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
              <div
                className="bg-primary h-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-center text-muted-foreground">{progress}%</p>
          </div>

          <div className="space-y-2 text-muted-foreground">
            <p className={progress >= 20 ? 'text-foreground' : ''}>
              ✓ Fetching dining hall menus
            </p>
            <p className={progress >= 40 ? 'text-foreground' : ''}>
              ✓ Analyzing nutritional data
            </p>
            <p className={progress >= 60 ? 'text-foreground' : ''}>
              ✓ Matching with your preferences
            </p>
            <p className={progress >= 80 ? 'text-foreground' : ''}>
              ✓ Calculating best options
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-6xl mx-auto p-8 space-y-8">
        <div className="text-center space-y-2">
          <h2>Select Your Meal</h2>
          <p className="text-muted-foreground">
            Choose the meal you plan to eat and provide feedback
          </p>
        </div>

        {/* Allergen Information */}
        <AllergenInfo />

        {/* Meal Options */}
        <div className="grid md:grid-cols-2 gap-6">
          {mealOptions.map((meal) => (
            <div
              key={meal.id}
              className={`
                border rounded-lg overflow-hidden cursor-pointer transition-all
                ${selectedMeal === meal.id
                  ? 'border-primary bg-primary/5 ring-2 ring-primary'
                  : 'border-border hover:border-primary/50'}
              `}
              onClick={() => setSelectedMeal(meal.id)}
            >
              {/* Meal Image */}
              {mealImages[meal.id] && (
                <div className="relative h-48 w-full overflow-hidden bg-muted">
                  <img
                    src={mealImages[meal.id]}
                    alt={meal.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 bg-accent text-accent-foreground rounded-full font-medium shadow-lg">
                    {meal.matchScore}% Match
                  </div>
                </div>
              )}

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-primary">{meal.name}</h3>
                  <p className="text-muted-foreground">{meal.diningHall}</p>
                  <div className="flex gap-2 mt-2">
                    {meal.dietaryTags.map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Allergen Warning */}
                <AllergenBadge allergens={meal.allergens} />

                <div className="space-y-2">
                  <p className="font-medium">Ingredients:</p>
                  <p className="text-muted-foreground">
                    {meal.ingredients.join(', ')}
                  </p>
                </div>

                <div className="grid grid-cols-4 gap-2 p-3 bg-muted rounded-lg">
                  <div>
                    <p className="text-muted-foreground">Calories</p>
                    <p className="font-medium">{meal.nutrition.calories}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Protein</p>
                    <p className="font-medium">{meal.nutrition.protein}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Carbs</p>
                    <p className="font-medium">{meal.nutrition.carbs}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Fat</p>
                    <p className="font-medium">{meal.nutrition.fat}</p>
                  </div>
                </div>

                {selectedMeal === meal.id && (
                  <div className="flex items-center gap-2 text-primary font-medium">
                    <span className="text-xl">✓</span>
                    <span>Selected</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Feedback Section */}
        {selectedMeal !== null && (
          <div className="border border-border rounded-lg p-6 space-y-6">
            <h3>Meal Feedback</h3>

            <div className="space-y-2">
              <label>Rating *</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className={`
                      w-12 h-12 rounded-lg border transition-colors
                      ${rating >= star
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border hover:border-primary/50'}
                    `}
                  >
                    ★
                  </button>
                ))}
              </div>
              <p className="text-muted-foreground">
                {rating === 0 ? 'Select a rating' :
                 rating === 1 ? 'Poor' :
                 rating === 2 ? 'Fair' :
                 rating === 3 ? 'Good' :
                 rating === 4 ? 'Very Good' :
                 'Excellent'}
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="notes">Notes (Optional)</label>
              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-3 bg-input-background rounded-lg border border-border min-h-24"
                placeholder="How was the meal? Any comments about taste, portion size, etc."
              />
            </div>

            <button
              onClick={handleSubmitFeedback}
              className="w-full p-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
            >
              Submit Feedback
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

import { MAJOR_ALLERGENS } from '../utils/allergens';

export default function AllergenInfo() {
  return (
    <div className="bg-secondary/30 border border-border rounded-lg p-6 space-y-4">
      <div className="flex items-start gap-3">
        <span className="text-2xl">ℹ️</span>
        <div className="flex-1">
          <h3 className="text-primary mb-2">FDA Major Food Allergens</h3>
          <p className="text-muted-foreground mb-4">
            The following are the top allergens recognized by the FDA. We automatically detect and flag these in all meal options.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {MAJOR_ALLERGENS.map((allergen, index) => (
              <div
                key={index}
                className="px-3 py-2 bg-white border border-border rounded-lg text-sm"
              >
                {allergen}
              </div>
            ))}
          </div>
          <p className="text-muted-foreground mt-4 text-sm">
            Always verify ingredients with dining staff if you have severe allergies or dietary restrictions.
          </p>
        </div>
      </div>
    </div>
  );
}

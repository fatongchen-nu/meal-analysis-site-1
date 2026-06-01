import { type Allergen } from '../utils/allergens';

interface AllergenBadgeProps {
  allergens: Allergen[];
}

export default function AllergenBadge({ allergens }: AllergenBadgeProps) {
  const hasAllergens = allergens.length > 0 && !allergens.includes('None');

  if (!hasAllergens) {
    return (
      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
        <p className="font-medium text-green-800 mb-1">✓ No Major Allergens</p>
        <p className="text-green-700 text-sm">This meal does not contain any of the FDA's major food allergens.</p>
      </div>
    );
  }

  return (
    <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
      <p className="font-medium text-destructive mb-2">⚠️ Contains Allergens:</p>
      <div className="flex flex-wrap gap-2 mb-2">
        {allergens.filter(a => a !== 'None').map((allergen, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-red-100 text-red-800 rounded text-sm font-medium border border-red-200"
          >
            {allergen}
          </span>
        ))}
      </div>
      <p className="text-destructive text-sm">
        Please verify ingredients if you have food allergies or sensitivities.
      </p>
    </div>
  );
}

import { projectId, publicAnonKey } from '/utils/supabase/info';

const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-531ac525`;

export interface MenuItem {
  name: string;
  category: string;
  station?: string;
  nutrition?: {
    calories?: number;
    protein?: string;
    carbs?: string;
    fat?: string;
  };
}

export interface DiningHallMenu {
  hallName: string;
  date: string;
  mealPeriod: string;
  items: MenuItem[];
}

export async function getMenuForHall(hallName: string): Promise<DiningHallMenu | null> {
  try {
    const response = await fetch(
      `${SERVER_URL}/menu/${encodeURIComponent(hallName)}`,
      {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      }
    );

    if (!response.ok) {
      const mockMenus = getMockMenus();
      return mockMenus[hallName] || null;
    }

    return await response.json();
  } catch (error) {
    // Backend not deployed, silently fall back to mock data
    const mockMenus = getMockMenus();
    return mockMenus[hallName] || null;
  }
}

export async function getAllMenus(): Promise<Record<string, DiningHallMenu>> {
  try {
    const response = await fetch(
      `${SERVER_URL}/menus/all`,
      {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      }
    );

    if (!response.ok) {
      return getMockMenus();
    }

    return await response.json();
  } catch (error) {
    // Backend not deployed, silently fall back to mock data
    return getMockMenus();
  }
}

// Mock menu data for when backend is not available
function getMockMenus(): Record<string, DiningHallMenu> {
  const today = new Date().toISOString().split('T')[0];

  const mockMenus: Record<string, DiningHallMenu> = {
    'Allison Dining Commons': {
      hallName: 'Allison Dining Commons',
      date: today,
      mealPeriod: 'All Day',
      items: [
        { name: 'Grilled Chicken Breast', category: 'Entrees', nutrition: { calories: 250, protein: '42g', carbs: '0g', fat: '6g' } },
        { name: 'Roasted Vegetables', category: 'Sides', nutrition: { calories: 120, protein: '3g', carbs: '18g', fat: '4g' } },
        { name: 'Brown Rice', category: 'Grains', nutrition: { calories: 215, protein: '5g', carbs: '45g', fat: '2g' } },
        { name: 'Garden Salad', category: 'Salads', nutrition: { calories: 80, protein: '2g', carbs: '12g', fat: '3g' } },
        { name: 'Pizza', category: 'Entrees', nutrition: { calories: 285, protein: '12g', carbs: '36g', fat: '10g' } }
      ]
    },
    'Sargent Dining Commons': {
      hallName: 'Sargent Dining Commons',
      date: today,
      mealPeriod: 'All Day',
      items: [
        { name: 'Mediterranean Pasta', category: 'Entrees', nutrition: { calories: 350, protein: '12g', carbs: '58g', fat: '8g' } },
        { name: 'Pasta Primavera', category: 'Entrees', nutrition: { calories: 320, protein: '10g', carbs: '54g', fat: '7g' } },
        { name: 'Caesar Salad', category: 'Salads', nutrition: { calories: 180, protein: '8g', carbs: '12g', fat: '12g' } },
        { name: 'Soup of the Day', category: 'Soups', nutrition: { calories: 180, protein: '8g', carbs: '22g', fat: '6g' } },
        { name: 'Fresh Fruit', category: 'Desserts', nutrition: { calories: 90, protein: '1g', carbs: '22g', fat: '0g' } }
      ]
    },
    'Elder Dining Commons': {
      hallName: 'Elder Dining Commons',
      date: today,
      mealPeriod: 'All Day',
      items: [
        { name: 'Stir-Fry Station', category: 'Asian', nutrition: { calories: 380, protein: '22g', carbs: '48g', fat: '12g' } },
        { name: 'Burgers', category: 'Grill', nutrition: { calories: 420, protein: '28g', carbs: '32g', fat: '18g' } },
        { name: 'Veggie Burger', category: 'Grill', nutrition: { calories: 320, protein: '18g', carbs: '38g', fat: '12g' } },
        { name: 'French Fries', category: 'Sides', nutrition: { calories: 365, protein: '4g', carbs: '48g', fat: '17g' } }
      ]
    }
  };

  return mockMenus;
}

export async function refreshMenus(): Promise<boolean> {
  try {
    const response = await fetch(
      `${SERVER_URL}/menus/refresh`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      }
    );

    return response.ok;
  } catch (error) {
    // Backend not deployed, return false to trigger fallback
    return false;
  }
}

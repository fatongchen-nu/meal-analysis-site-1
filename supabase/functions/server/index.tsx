import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { scrapeDiningHall, scrapeAllDiningHalls } from "./scraper.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-531ac525/health", (c) => {
  return c.json({ status: "ok" });
});

// Get menu for a specific dining hall
app.get("/make-server-531ac525/menu/:hallName", async (c) => {
  try {
    const hallName = decodeURIComponent(c.req.param('hallName'));

    // Check cache first
    const cacheKey = `menu:${hallName}:${new Date().toISOString().split('T')[0]}`;
    const cachedMenu = await kv.get(cacheKey);

    if (cachedMenu) {
      console.log(`Returning cached menu for ${hallName}`);
      return c.json(cachedMenu);
    }

    // Scrape fresh data
    console.log(`Scraping fresh menu for ${hallName}`);
    const menu = await scrapeDiningHall(hallName);

    if (menu) {
      // Cache for 6 hours
      await kv.set(cacheKey, menu);
      return c.json(menu);
    }

    return c.json({ error: 'Menu not found' }, 404);
  } catch (error) {
    console.log(`Error fetching menu: ${error}`);
    return c.json({ error: 'Failed to fetch menu' }, 500);
  }
});

// Get all menus
app.get("/make-server-531ac525/menus/all", async (c) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const cacheKey = `menus:all:${today}`;

    // Check cache first
    const cachedMenus = await kv.get(cacheKey);

    if (cachedMenus) {
      console.log('Returning cached menus for all dining halls');
      return c.json(cachedMenus);
    }

    // Scrape fresh data
    console.log('Scraping fresh menus for all dining halls');
    const menus = await scrapeAllDiningHalls();

    // Cache for 6 hours
    await kv.set(cacheKey, menus);

    return c.json(menus);
  } catch (error) {
    console.log(`Error fetching all menus: ${error}`);
    return c.json({ error: 'Failed to fetch menus' }, 500);
  }
});

// Force refresh all menus (clears cache and scrapes fresh)
app.post("/make-server-531ac525/menus/refresh", async (c) => {
  try {
    console.log('Force refreshing all menus');
    const today = new Date().toISOString().split('T')[0];

    // Scrape fresh data
    const menus = await scrapeAllDiningHalls();

    // Update cache
    const cacheKey = `menus:all:${today}`;
    await kv.set(cacheKey, menus);

    // Also update individual hall caches
    for (const [hallName, menu] of Object.entries(menus)) {
      const hallCacheKey = `menu:${hallName}:${today}`;
      await kv.set(hallCacheKey, menu);
    }

    return c.json({ success: true, message: 'Menus refreshed', menus });
  } catch (error) {
    console.log(`Error refreshing menus: ${error}`);
    return c.json({ error: 'Failed to refresh menus' }, 500);
  }
});

Deno.serve(app.fetch);
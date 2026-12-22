'use strict';

/*
 * EDIT THIS FILE TO CUSTOMISE GONZO HOME.
 *
 * These are the defaults for a new browser or after a homepage reset.
 * Keep IDs unique and stable. Do not publish private addresses or passwords
 * in this file; add private service URLs through the homepage instead.
 */
const CONFIG = {
  name: 'Gonzo',
  theme: 'dark',        // 'dark' or 'light'
  engine: 'google',     // 'google', 'duckduckgo' or 'bing'

  // Application tiles. Leave url empty to configure the link in the browser.
  apps: [
    { id: 'a0', name: 'Gonzo Remote',         icon: 'monitor',  color: '#bda0ff', url: '' },
    { id: 'a1', name: 'Jellyfin',             icon: 'play',     color: '#bba7ff', url: '' },
    { id: 'a2', name: 'Payment Diary',        icon: 'wallet',   color: '#71d8af', url: '' },
    { id: 'a3', name: 'Football Intelligence',icon: 'trophy',   color: '#f6cf79', url: '' },
    { id: 'a4', name: 'Cockpit',              icon: 'server',   color: '#72cde9', url: '' },
    { id: 'a5', name: 'Portainer',            icon: 'box',      color: '#86b4ff', url: '' },
    { id: 'a6', name: 'Home storage',         icon: 'drive',    color: '#c8a9ff', url: '' },
    { id: 'a7', name: 'Gonzo Home',           icon: 'house',    color: '#b5a0ff', url: '' },
    { id: 'a8', name: 'Downloads',            icon: 'download', color: '#f1a8c7', url: '' },
  ],

  // Everyday bookmarks.
  links: [
    { id: 'l0', name: 'Google',   icon: 'globe', url: 'https://google.com',      color: '#bda0ff' },
    { id: 'l1', name: 'YouTube',  icon: 'play',  url: 'https://youtube.com',     color: '#bda0ff' },
    { id: 'l2', name: 'Gmail',    icon: 'mail',  url: 'https://mail.google.com', color: '#bda0ff' },
    { id: 'l3', name: 'ChatGPT',  icon: 'chat',  url: 'https://chatgpt.com',     color: '#bda0ff' },
    { id: 'l4', name: 'eBay',     icon: 'shop',  url: 'https://ebay.co.uk',      color: '#bda0ff' },
    { id: 'l5', name: 'BBC News', icon: 'news',  url: 'https://bbc.co.uk/news',  color: '#bda0ff' },
  ],

  notes: '',
  location: null,       // Choose a weather location in the dashboard.
};

// Keep this key unchanged to retain existing browser preferences.
const STORAGE_KEY = 'gonzo-home-v1';

const SEARCH_ENGINES = {
  google: 'https://www.google.com/search?q=',
  duckduckgo: 'https://duckduckgo.com/?q=',
  bing: 'https://www.bing.com/search?q=',
};

const WEATHER_REFRESH_MS = 20 * 60 * 1000;

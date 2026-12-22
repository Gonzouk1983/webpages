'use strict';

/*
 * EDIT THIS FILE TO CUSTOMISE GONZO HOME.
 *
 * These values are used on every device. Edit them, then redeploy the site.
 * Keep IDs unique. All URLs here can be seen by visitors to the hosted site.
 * Never put credentials, passwords, tokens or secret URLs in this file.
 */
const CONFIG = {
  name: 'Gonzo',

  // Application tiles. Enter full HTTP/HTTPS URLs below. Blank tiles are disabled.
  apps: [
    { id: 'a0', name: 'Gonzo Remote',         icon: 'monitor',  color: '#bda0ff', url: 'https://gonzo.tail383f82.ts.net' },
    { id: 'a1', name: 'Jellyfin',             icon: 'play',     color: '#bba7ff', url: 'http://192.168.0.164:8096' },
    { id: 'a2', name: 'Payment Diary',        icon: 'wallet',   color: '#71d8af', url: 'http://192.168.0.164:8098' },
    { id: 'a3', name: 'Football Intelligence',icon: 'trophy',   color: '#f6cf79', url: 'https://gfi.gonzouk.uk/' },
    { id: 'a4', name: 'Cockpit',              icon: 'server',   color: '#72cde9', url: 'https://192.168.0.164:9090' },
    { id: 'a5', name: 'Portainer',            icon: 'box',      color: '#86b4ff', url: 'https://192.168.0.164:9443' },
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
  // Peterborough city centre (approximate public coordinates).
  location: { name: 'Peterborough, UK', latitude: 52.57, longitude: -0.24 },
};

// Keep this key unchanged to retain existing browser notes.
const STORAGE_KEY = 'gonzo-home-v1';

const WEATHER_REFRESH_MS = 20 * 60 * 1000;

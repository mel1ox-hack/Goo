// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDiGg0Ulp7d_QXP8Fvc-S2QSKPm__b2zlo",                 // your api key
  authDomain: "yell-18231.firebaseapp.com",         // your auth domain e.g. your-app.firebaseapp.com
  databaseURL: "https://yell-18231-default-rtdb.firebaseio.com",      // e.g. https://your-app-default-rtdb.firebaseio.com
  projectId: "yell-18231",           // your firebase project id
  storageBucket: "yell-18231.firebaseapp.com",   // e.g. your-app.appspot.com
  messagingSenderId: "758783256385",
  appId: "1:758783256385:web:a4bb9064498d1cd94763c0",
  measurementId: "G-FYMLRFYPE7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };
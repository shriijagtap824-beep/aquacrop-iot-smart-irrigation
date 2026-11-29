
import { initializeApp } from
"https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from
"https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

import {
  getDatabase,
  ref,
  onValue
} from
"https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js";

// KEEP YOUR EXISTING FIREBASE CONFIGURATION HERE

const firebaseConfig = {
  apiKey: "AIzaSyDoR-PCoSy67RvJaUw3a9unnDo4D25bpic",
  authDomain: "aquacrop-nexora.firebaseapp.com",
  databaseURL: "https://aquacrop-nexora-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "aquacrop-nexora",
  storageBucket: "aquacrop-nexora.firebasestorage.app",
  messagingSenderId: "600970094957",
  appId: "1:600970094957:web:d1210e0152f4c388071264"
};

  // Paste your existing seven Firebase configuration fields here
};

// INITIALIZE FIREBASE

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

// HTML ELEMENTS

const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("loginSection");
const dashboardSection =
  document.getElementById("dashboardSection");

const loginError = document.getElementById("loginError");
const loginButton = document.getElementById("loginButton");

// LOGIN FUNCTION

loginForm.addEventListener("submit", async (event) => {

  event.preventDefault();

  loginError.textContent = "";
  loginButton.disabled = true;
  loginButton.textContent = "Logging in...";

  const email =
    document.getElementById("email").value.trim();

  const password =
    document.getElementById("password").value;

  try {

    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  } catch (error) {

    loginError.textContent =
      "Login failed: " + error.message;

  } finally {

    loginButton.disabled = false;
    loginButton.textContent = "Login to Dashboard";

  }

});

// AUTHENTICATION STATE

let stopListening = null;

onAuthStateChanged(auth, (user) => {

  if (user) {

    loginSection.hidden = true;
    dashboardSection.hidden = false;

    startDashboard();

  } else {

    loginSection.hidden = false;
    dashboardSection.hidden = true;

    if (stopListening) {
      stopListening();
      stopListening = null;
    }

  }

});

// FIREBASE SENSOR DATA

function startDashboard() {

  const latestRef =
    ref(database, "AquaCrop/latest");

  stopListening = onValue(
    latestRef,

    (snapshot) => {

      const data = snapshot.val();

      if (!data) return;

      const ph = document.getElementById("ph");
      const ec = document.getElementById("ec");
      const tds = document.getElementById("tds");
      const turbidity =
        document.getElementById("turbidity");

      if (ph) ph.textContent = data.ph ?? "--";
      if (ec) ec.textContent = data.ec ?? "--";
      if (tds) tds.textContent = data.tds ?? "--";
      if (turbidity) {
        turbidity.textContent = data.turbidity ?? "--";
      }

      console.log("AquaCrop readings:", data);

    },

    (error) => {
      console.error("Database error:", error);
    }
  );

                           }

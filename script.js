
/* =====================================
   AQUACROP - TEAM NEXORA
   Firebase Realtime Database
   ===================================== */

import { initializeApp } from
  "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";

import {
  getDatabase,
  ref,
  onValue
} from
  "https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js";

// 1. YOUR FIREBASE CONFIGURATION
// Replace these placeholders with your own
// configuration from Firebase Console.

const firebaseConfig = {
  apiKey: "AIzaSyDoR-PCoSy67RvJaUw3a9unnDo4D25bpic",
  authDomain: "aquacrop-nexora.firebaseapp.com",
  databaseURL: "https://aquacrop-nexora-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "aquacrop-nexora",
  storageBucket: "https://aquacrop-nexora.firebasestorage.app",
  messagingSenderId: "600970094957",
  appId: "1:600970094957:web:d1210e0152f4c388071264"
};

// 2. CONNECT TO FIREBASE

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// 3. DASHBOARD ELEMENTS

const phElement = document.getElementById("ph");
const ecElement = document.getElementById("ec");
const tdsElement = document.getElementById("tds");
const turbidityElement =
  document.getElementById("turbidity");

const statusElement =
  document.getElementById("waterStatus");

const messageElement =
  document.getElementById("waterMessage");

const cropElement =
  document.getElementById("cropMessage");

const connectionElement =
  document.querySelector(".connection");

// 4. DISPLAY CONNECTION STATUS

function setConnection(message) {
  if (connectionElement) {
    connectionElement.textContent = message;
  }
}

// 5. UPDATE DASHBOARD

function updateDashboard(data) {

  if (!data) {
    statusElement.textContent = "No readings available";
    messageElement.textContent =
      "Waiting for the first sensor reading.";
    return;
  }

  phElement.textContent =
    data.ph ?? "--";

  ecElement.textContent =
    data.ec != null ? data.ec + " mS/cm" : "--";

  tdsElement.textContent =
    data.tds != null ? data.tds + " ppm" : "--";

  turbidityElement.textContent =
    data.turbidity != null
      ? data.turbidity + " NTU"
      : "--";

  // Never treat demonstration readings as real.
  if (data.is_demo === true ||
      data.water_status === "DEMO_ONLY_NOT_TESTED") {

    statusElement.textContent =
      "Demonstration Data";

    messageElement.textContent =
      "These are sample readings. No real water quality assessment has been performed.";

    cropElement.textContent =
      "Crop recommendations will be available after calibrated sensor readings and crop-specific guidelines are validated.";

    return;
  }

  statusElement.textContent =
    "Measurements Received";

  messageElement.textContent =
    "Readings received successfully. Check calibrated measurements against irrigation water quality guidelines.";

  cropElement.textContent =
    "Crop suitability assessment is pending validated water quality rules and crop tolerance data.";
}

// 6. LISTEN TO FIREBASE DATA

const latestRef = ref(database, "AquaCrop/latest");

onValue(
  latestRef,

  (snapshot) => {
    const data = snapshot.val();

    setConnection("🟢 Connected to Firebase");

    updateDashboard(data);

    console.log("AquaCrop data:", data);
  },

  (error) => {
    console.error("Firebase error:", error);

    setConnection("🔴 Firebase connection error");

    statusElement.textContent =
      "Connection Error";

    messageElement.textContent =
      "Unable to retrieve data. Check your Firebase configuration and database access rules.";
  }
);

console.log("AquaCrop Dashboard Initialized");
  

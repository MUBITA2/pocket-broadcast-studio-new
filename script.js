
/* =====================================
   POCKET BROADCAST STUDIO
   Stage 2: Studio Interaction
===================================== */

// Dashboard elements
const cameraCount = document.getElementById("camera-count");
const sceneStatus = document.getElementById("scene-status");
const audioStatus = document.getElementById("audio-status");
const broadcastStatus = document.getElementById("broadcast-status");

// Production controls
const previewButton = document.getElementById("preview-button");
const takeButton = document.getElementById("take-button");
const transitionButton = document.getElementById("transition-button");

// Production monitor
const monitor = document.querySelector(".monitor-placeholder");
const monitorHeading = monitor.querySelector("h3");
const monitorMessage = monitor.querySelector("p");

// Navigation
const navigationLinks = document.querySelectorAll(".sidebar nav a");

// Initial studio state
let productionState = "standby";
let previewActive = false;


/* =====================================
   NAVIGATION SYSTEM
===================================== */

navigationLinks.forEach(link => {
  link.addEventListener("click", () => {

    navigationLinks.forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});


/* =====================================
   PRODUCTION PREVIEW
===================================== */

previewButton.addEventListener("click", () => {

  previewActive = true;
  productionState = "preview";

  sceneStatus.textContent = "Preview";

  monitorHeading.textContent = "Preview Mode";

  monitorMessage.textContent =
    "Production preview is selected. Video sources will be connected in the camera stage.";

  previewButton.textContent = "Preview Active";

  takeButton.textContent = "TAKE";

});


/* =====================================
   TAKE CONTROL
===================================== */

takeButton.addEventListener("click", () => {

  if (!previewActive) {

    monitorHeading.textContent = "Select Preview First";

    monitorMessage.textContent =
      "Choose Preview before using the TAKE control.";

    return;
  }

  productionState = "program";

  sceneStatus.textContent = "Program";

  monitorHeading.textContent = "Program Output";

  monitorMessage.textContent =
    "Program output selected. Actual video switching will be implemented in a later stage.";

  previewButton.textContent = "Preview";

  takeButton.textContent = "PROGRAM ACTIVE";

});


/* =====================================
   TRANSITION CONTROL
===================================== */

transitionButton.addEventListener("click", () => {

  if (productionState === "standby") {

    monitorHeading.textContent = "No Active Production";

    monitorMessage.textContent =
      "Select Preview before starting a transition.";

    return;
  }

  monitorHeading.textContent = "Transition Selected";

  monitorMessage.textContent =
    "Transition control is responding. Visual transitions will be added in a later stage.";

  transitionButton.textContent = "Transition Selected";

});


/* =====================================
   STUDIO INITIALISATION
===================================== */

function initialiseStudio() {

  cameraCount.textContent = "0";

  sceneStatus.textContent = "None";

  audioStatus.textContent = "Ready";

  broadcastStatus.textContent = "Offline";

  monitorHeading.textContent = "Production Preview";

  monitorMessage.textContent =
    "Your selected production scene will appear here.";

  console.log("Pocket Broadcast Studio");
  console.log("Stage 2: Studio Interaction Ready");

}

initialiseStudio();

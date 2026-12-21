
const video = document.getElementById("camera-preview");
const message = document.getElementById("camera-message");
const startButton = document.getElementById("start-camera");
const stopButton = document.getElementById("stop-camera");
const studioStatus = document.getElementById("studio-status");
const activeCamera = document.getElementById("active-camera");

const cameraStatuses = {
  1: document.getElementById("camera-1-status"),
  2: document.getElementById("camera-2-status"),
  3: document.getElementById("camera-3-status")
};

let cameraStream = null;
let selectedCamera = 1;

async function startCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    message.textContent = "Camera access is not supported in this browser.";
    return;
  }

  stopCamera();

  message.textContent = "Connecting to camera...";

  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: selectedCamera === 1 ? "user" : "environment"
      },
      audio: false
    });

    video.srcObject = cameraStream;

    message.textContent = "";
    studioStatus.textContent = "Camera connected";
    activeCamera.textContent = "Selected input: Camera " + selectedCamera;

    cameraStatuses[selectedCamera].textContent = "Connected";

  } catch (error) {
    message.textContent = "Camera could not be started. Check camera permissions.";
    studioStatus.textContent = "Camera disconnected";
    console.error("Camera error:", error);
  }
}

function stopCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }

  video.srcObject = null;

  Object.values(cameraStatuses).forEach(status => {
    status.textContent = "Not connected";
  });

  studioStatus.textContent = "Studio is ready";
  message.textContent = "Camera preview will appear here.";
}

startButton.addEventListener("click", startCamera);
stopButton.addEventListener("click", stopCamera);

document.querySelectorAll(".camera-select").forEach(button => {
  button.addEventListener("click", () => {
    selectedCamera = Number(button.dataset.camera);

    activeCamera.textContent = "Selected input: Camera " + selectedCamera;

    if (cameraStream) {
      startCamera();
    } else {
      message.textContent = "Camera " + selectedCamera + " selected. Press Start Camera.";
    }
  });
});

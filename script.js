const vin = document.getElementById("vin");
const video = document.createElement("video");
video.muted = true;
video.loop = true;
video.playsInline = true;
video.style.width = "100%";
document.body.appendChild(video);

vin.onchange = function () {
	  video.src = URL.createObjectURL(vin.files[0]);
	  video.play();
};

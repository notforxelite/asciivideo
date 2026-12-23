const vin = document.getElementById("vin");
const video = document.createElement("video");
video.muted = true;
video.loop = true;
video.playsInline = true;
video.style.display = "none";
document.body.appendChild(video);

vin.onchange = function () {
	  video.src = URL.createObjectURL(vin.files[0]);
	  video.play();
};
const art = document.getElementById("asciiscreen");
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
const chars = "?%&§#@";

function draw() {
	  if (video.videoWidth) {
		      const w = 130;
		      const h = Math.round(w * video.videoHeight / video.videoWidth * 0.6);
		      canvas.width = w;
		      canvas.height = h;
		      ctx.drawImage(video, 0, 0, w, h);
		      const p = ctx.getImageData(0, 0, w, h).data;
		      let text = "";
		      for (let i = 0; i < p.length; i += 4) {
			            const light = (p[i] + p[i + 1] + p[i + 2]) / 3;
			            text += chars[Math.floor(light / 256 * chars.length)];
			            if ((i / 4 + 1) % w === 0) text += "\n";
			          }
		      art.textContent = text;
		  art.style.backgroundImage = "url(" + canvas.toDataURL() + ")";
		    }
	  setTimeout(draw, 42);
}
draw();

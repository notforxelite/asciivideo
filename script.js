const vin = document.getElementById("vin");
const art = document.getElementById("asciiscreen");
const btn = document.getElementById("export");

const video = document.createElement("video");
video.muted = true;
video.loop = true;
video.playsInline = true;
video.style.display = "none";
document.body.appendChild(video);

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
const out = document.createElement("canvas");
const pen = out.getContext("2d");
const chars = " ?%&§#@";
let rec = null;

vin.onchange = function () {
	  video.src = URL.createObjectURL(vin.files[0]);
	  video.play();
};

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
		      paint(text, w, h);
		    }
	  setTimeout(draw, 42);
}

function paint(text, w, h) {
	  if (!rec) return;
	  pen.globalCompositeOperation = "source-over";
	  pen.fillStyle = "black";
	  pen.fillRect(0, 0, out.width, out.height);
	  pen.fillStyle = "white";
	  pen.font = "bold 15px monospace";
	  text.split("\n").forEach(function (row, y) {
		      pen.fillText(row, 0, (y + 1) * 15, w * 9);
		    });
	  pen.globalCompositeOperation = "multiply";
	  pen.imageSmoothingEnabled = false;
	  pen.drawImage(canvas, 0, 0, w * 9, h * 15);
}

btn.onclick = function () {
	  if (rec || !video.videoWidth) return;
	  out.width = canvas.width * 9;
	  out.height = canvas.height * 15;
	  const parts = [];
	  rec = new MediaRecorder(out.captureStream(24), { videoBitsPerSecond: 8000000 });
	  rec.ondataavailable = function (e) { parts.push(e.data); };
	  rec.onstop = function () {
		      const a = document.createElement("a");
		      a.href = URL.createObjectURL(new Blob(parts, { type: "video/webm" }));
		      a.download = "ascii.webm";
		      a.click();
		      rec = null;
		      btn.textContent = "Export";
		      video.loop = true;
		      video.play();
		    };
	  video.loop = false;
	  video.currentTime = 0;
	  video.onended = function () { rec.stop(); };
	  video.play();
	  rec.start();
	  btn.textContent = "Recording...";
};

draw();

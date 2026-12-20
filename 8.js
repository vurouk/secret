document.querySelector("audio").volume = 0.05;
const kn = document.querySelector(".doors button");
const ek = document.querySelector(".os-screen");
kn.onclick = function () {
  ek.style.display = "flex";
  document.querySelector("audio").play();
};
const zakr = document.querySelector(".close-kn");
zakr.onclick = function () {
  ek.style.display = "none";
};
const music = document.querySelector(".mus");
const pl = document.querySelector(".player");
music.onclick = function () {
  pl.style.display = "block";
};
const muszakr = document.querySelector(".mus-kn");
muszakr.onclick = function () {
  pl.style.display = "none";
};
const musnow = document.querySelector("audio");
const tr1 = document.querySelector(".t1");
const tr2 = document.querySelector(".t2");
const tr3 = document.querySelector(".t3");
tr1.onclick = function () {
  musnow.src = "../mp3/mirrors.mp3";
  musnow.play();
  tr1.classList.add("active");
  tr2.classList.remove("active");
  tr3.classList.remove("active");
};
tr2.onclick = function () {
  musnow.src = "../mp3/retire.mp3";
  musnow.play();
  tr1.classList.remove("active");
  tr2.classList.add("active");
  tr3.classList.remove("active");
};
tr3.onclick = function () {
  musnow.src = "../mp3/nightlight.mp3";
  musnow.play();
  tr1.classList.remove("active");
  tr2.classList.remove("active");
  tr3.classList.add("active");
};
const stopBtn = document.querySelector(".stop-btn");
stopBtn.onclick = function () {
  if (musnow.paused) {
    musnow.play();
  } else {
    musnow.pause();
  }
};
const gl = document.querySelector(".gale");
const picIcon = document.querySelector(".pic-icon");
picIcon.onclick = function () {
  gl.style.display = "block";
};
const galzakr = document.querySelector(".close-gale");
galzakr.onclick = function () {
  gl.style.display = "none";
};
const foto = document.querySelector(".foto");
const gb1 = document.querySelector(".gb1");
const gb2 = document.querySelector(".gb2");
const gb3 = document.querySelector(".gb3");
const gb4 = document.querySelector(".gb4");

gb1.onclick = function () {
  if (foto.style.display === "block" && foto.src.includes("nnn.png")) {
    foto.style.display = "none";
  } else {
    foto.src = "../image/nnn.png";
    foto.style.display = "block";
  }
};

gb2.onclick = function () {
  if (foto.style.display === "block" && foto.src.includes("iii.jpg")) {
    foto.style.display = "none";
  } else {
    foto.src = "../image/iii.jpg";
    foto.style.display = "block";
  }
};

gb3.onclick = function () {
  if (foto.style.display === "block" && foto.src.includes("ppp.png")) {
    foto.style.display = "none";
  } else {
    foto.src = "../image/ppp.png";
    foto.style.display = "block";
  }
};

gb4.onclick = function () {
  if (foto.style.display === "block" && foto.src.includes("ooo.jpg")) {
    foto.style.display = "none";
  } else {
    foto.src = "../image/ooo.jpg";
    foto.style.display = "block";
  }
};
foto.onclick = function () {
  foto.style.display = "none";
};
const note = document.querySelector(".notepad");
const texIcon = document.querySelector(".tex");
const noteZakr = document.querySelector(".close-note");

texIcon.onclick = function () {
  note.style.display = "block";
};

noteZakr.onclick = function () {
  note.style.display = "none";
};

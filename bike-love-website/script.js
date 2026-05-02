function checkPass() {
  let password = document.getElementById("pass").value;

  if (password === "102126") {
    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
    typeText();
    startHearts();
  } else {
    alert("Wrong Password ❌");
  }
}

let msg = "Lost roads... Late nights... Forever with you ❤️";
let i = 0;

function typeText() {
  let text = document.getElementById("text");
  text.innerHTML = "";

  let typing = setInterval(() => {
    if (i < msg.length) {
      text.innerHTML += msg.charAt(i);
      i++;
    } else {
      clearInterval(typing);
    }
  }, 90);
}

let isPlaying = false;

function toggleMusic() {
  let song = document.getElementById("song");
  let btn = document.querySelector(".musicBtn");

  if (!isPlaying) {
    song.play();
    btn.innerHTML = "⏸ Pause Song";
    isPlaying = true;
  } else {
    song.pause();
    btn.innerHTML = "🎵 Play Song";
    isPlaying = false;
  }
}

function showPopup() {
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function startHearts() {
  setInterval(() => {
    let heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 6000);
  }, 500);
}
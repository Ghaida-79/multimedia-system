const input = document.getElementById("morse-input");
const playButton = document.getElementById("play-button");

const morsePlayer = new jscw({
  wpm: 18,
  freq: 600
});

playButton.addEventListener("click", function() {

  const message = input.value.trim();

  if (message === "") {
    alert("Please enter a message first!")
    return;
  }

  morsePlayer.play(message);
});
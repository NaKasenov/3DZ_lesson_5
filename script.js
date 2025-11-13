const smallCups = document.querySelectorAll(".small-cup");

const currentVolumeEl = document.getElementById("current-volume");

const GOAL_VOLUME_ML = 2000;

smallCups.forEach((cup, index) => {
  cup.addEventListener("click", () => {
    highlightCups(index);
  });
});

function highlightCups(selectedIndex) {
  smallCups.forEach((cup, index) => {
    if (index <= selectedIndex) {
      cup.classList.add("filled");
    } else {
      cup.classList.remove("filled");
    }
  });

  updateVolume();
}

function updateVolume() {
  const filledCups = document.querySelectorAll(".small-cup.filled");

  const currentVolumeML = filledCups.length * 250;

  const currentVolumeL = currentVolumeML / 1000;

  currentVolumeEl.textContent = `${currentVolumeL.toFixed(2)} Л`;
}

updateVolume();

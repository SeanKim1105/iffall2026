// Bounces the "Wait!!!" heading the first time it scrolls into view,
// and again every time someone clicks it.

var bounceHeading = document.querySelector(".bounce-in");

function bounce() {
  // Take the class off, then put it back, so the animation can replay
  bounceHeading.classList.remove("bounce");
  void bounceHeading.offsetWidth; // makes the browser notice the class was removed
  bounceHeading.classList.add("bounce");
}

// IntersectionObserver tells us when an element appears on screen
var watcher = new IntersectionObserver(function (entries) {
  if (entries[0].isIntersecting) {
    bounce();
    watcher.disconnect(); // only the first time
  }
}, { threshold: 0.6 });

watcher.observe(bounceHeading);

bounceHeading.addEventListener("click", bounce);
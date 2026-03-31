const hour = new Date().getHours();
let greeting;

if (hour < 12) {
  greeting = "Good morning";
} else if (hour < 17) {
  greeting = "Good afternoon";
} else {
  greeting = "Good evening";
}

// This targets the <p> with class "bio" and overwrites it
document.querySelector('.bio').textContent = greeting + " — I'm Jid. I can create better visuals for your brand and give your data the better story it deserves.";
const toggleBtn = document.getElementById('themeToggle');

toggleBtn.addEventListener('click', function() {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    toggleBtn.textContent = 'Light mode';
  } else {
    toggleBtn.textContent = 'Dark mode';
  }
});
const decodeLink = document.getElementById('decodeLink');
const countKey = 'decodeClicks';

let clicks = localStorage.getItem(countKey);

if (clicks === null) {
  clicks = 0;
}

decodeLink.textContent = 'DECODE — my content platform (' + clicks + ' visits)';

decodeLink.addEventListener('click', function() {
  clicks = parseInt(clicks) + 1;
  localStorage.setItem(countKey, clicks);
  decodeLink.textContent = 'DECODE — my content platform (' + clicks + ' visits)';
});
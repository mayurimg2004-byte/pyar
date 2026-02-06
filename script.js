const pages = document.querySelectorAll('.page');
let current = 0;

function nextPage() {
  if (current < pages.length - 1) {
    pages[current].classList.remove('active');
    current++;
    pages[current].classList.add('active');
  }
}

document.addEventListener('click', (e) => {
  if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'VIDEO') {
    nextPage();
  }
});

function playSong() {
  const video = document.getElementById('song');
  video.style.display = "block";
  video.play();
}

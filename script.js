const pond = document.getElementById('pond');
const scoreEl = document.getElementById('score');
const statusEl = document.getElementById('status');
const castButton = document.getElementById('castButton');
const resetButton = document.getElementById('resetButton');

let score = 0;
let activeFishId = 0;

function updateScore() {
  scoreEl.textContent = score;
}

function setStatus(message) {
  statusEl.textContent = message;
}

function getRandomSize() {
  const roll = Math.random();

  if (roll < 0.2) return 'small';
  if (roll < 0.55) return 'medium';
  return 'large';
}

function createFish() {
  const fish = document.createElement('button');
  fish.type = 'button';
  fish.className = `fish ${getRandomSize()}`;
  fish.dataset.size = fish.classList[1];
  fish.dataset.id = ++activeFishId;

  const body = document.createElement('span');
  body.className = 'fish-body';
  const tail = document.createElement('span');
  tail.className = 'fish-tail';
  const eye = document.createElement('span');
  eye.className = 'fish-eye';

  body.append(tail, eye);
  fish.appendChild(body);

  const x = Math.random() * (pond.clientWidth - 120);
  const y = Math.random() * (pond.clientHeight - 80);
  fish.style.left = `${x}px`;
  fish.style.top = `${y}px`;
  fish.style.transform = `rotate(${Math.random() > 0.5 ? 8 : -8}deg)`;

  fish.addEventListener('click', () => handleCatch(fish));

  pond.appendChild(fish);

  window.setTimeout(() => {
    if (fish.isConnected) {
      fish.remove();
      setStatus('The fish swam away. Try another cast!');
    }
  }, 2200);
}

function handleCatch(fish) {
  const size = fish.dataset.size;
  fish.remove();

  if (size === 'large') {
    score += 1;
    updateScore();
    setStatus('You caught a large fish! That one counts for points.');
  } else {
    setStatus(`A ${size} fish slipped away. Only large fish count.`);
  }
}

function castLine() {
  setStatus('A fish is approaching...');
  createFish();
}

castButton.addEventListener('click', castLine);
resetButton.addEventListener('click', () => {
  score = 0;
  updateScore();
  pond.innerHTML = '';
  setStatus('Game reset. Cast again!');
});

updateScore();
setStatus('Cast your line to see what swims by.');

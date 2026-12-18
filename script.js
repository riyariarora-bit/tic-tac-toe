const cells = [...document.querySelectorAll('.cell')];
const statusLine = document.getElementById('status');
const playerX = document.getElementById('playerX');
const playerO = document.getElementById('playerO');
const turnX = document.getElementById('turnX');
const turnO = document.getElementById('turnO');
const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const winningLines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let board = Array(9).fill('');
let current = 'X';
let finished = false;
let scores = { X: 0, O: 0 };

function setTurn() {
  playerX.classList.toggle('active', current === 'X' && !finished);
  playerO.classList.toggle('active', current === 'O' && !finished);
  turnX.textContent = current === 'X' && !finished ? 'YOUR TURN' : 'WAITING';
  turnO.textContent = current === 'O' && !finished ? 'YOUR TURN' : 'WAITING';
  statusLine.innerHTML = `<span class="status-mark ${current === 'O' ? 'o-symbol' : 'x-symbol'}">${current === 'X' ? '×' : '○'}</span> Player ${current === 'X' ? '1' : '2'}, it's your move`;
}

function play(index) {
  if (finished || board[index]) return;
  board[index] = current;
  const cell = cells[index];
  cell.textContent = current === 'X' ? '×' : '○';
  cell.classList.add(current === 'X' ? 'mark-x' : 'mark-o');
  cell.setAttribute('aria-label', `Row ${Math.floor(index / 3) + 1}, column ${index % 3 + 1}, ${current === 'X' ? 'X' : 'O'}`);
  cell.disabled = true;

  const line = winningLines.find(([a,b,c]) => board[a] && board[a] === board[b] && board[b] === board[c]);
  if (line) {
    finished = true;
    line.forEach(i => cells[i].classList.add('winner'));
    scores[current]++;
    scoreXEl.textContent = scores.X;
    scoreOEl.textContent = scores.O;
    playerX.classList.toggle('active', current === 'X');
    playerO.classList.toggle('active', current === 'O');
    turnX.textContent = current === 'X' ? 'WINNER!' : 'ROUND OVER';
    turnO.textContent = current === 'O' ? 'WINNER!' : 'ROUND OVER';
    statusLine.innerHTML = `<span class="status-mark ${current === 'O' ? 'o-symbol' : 'x-symbol'}">${current === 'X' ? '×' : '○'}</span> Player ${current === 'X' ? '1' : '2'} takes the round!`;
    cells.forEach(button => button.disabled = true);
    return;
  }
  if (board.every(Boolean)) {
    finished = true;
    playerX.classList.remove('active');
    playerO.classList.remove('active');
    turnX.textContent = turnO.textContent = 'ROUND OVER';
    statusLine.textContent = 'A draw! Nicely played.';
    return;
  }
  current = current === 'X' ? 'O' : 'X';
  setTurn();
}

function newRound() {
  board = Array(9).fill('');
  current = 'X';
  finished = false;
  cells.forEach((cell, i) => {
    cell.textContent = '';
    cell.disabled = false;
    cell.className = 'cell';
    cell.setAttribute('aria-label', `Row ${Math.floor(i / 3) + 1}, column ${i % 3 + 1}, empty`);
  });
  setTurn();
}

cells.forEach(cell => cell.addEventListener('click', () => play(Number(cell.dataset.index))));
document.getElementById('resetButton').addEventListener('click', newRound);
document.getElementById('scoreReset').addEventListener('click', () => {
  scores = { X: 0, O: 0 };
  scoreXEl.textContent = scoreOEl.textContent = '0';
  newRound();
});
setTurn();

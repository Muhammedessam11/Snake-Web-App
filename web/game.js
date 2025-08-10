const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const size = 20; 
const cols = canvas.width / size; // 20
const rows = canvas.height / size;

let snake = [{x:9, y:9}];
let dir = {x:0, y:0};
let food = null;
let score = 0;
let gameInterval = null;
let speed = 120; 
let running = false;

const API = 'http://localhost:4000/api'; 

async function fetchHighScores(){
  try{
    const res = await fetch(`${API}/scores`);
    if(!res.ok) return;
    const data = await res.json();
    const list = document.getElementById('highscores');
    list.innerHTML = '';
    data.forEach(s => {
      const li = document.createElement('li');
      li.textContent = `${s.name} — ${s.score}`;
      list.appendChild(li);
    });
  }catch(err){
    console.warn('fetch scores failed', err);
  }
}

function placeFood(){
  while(true){
    const fx = Math.floor(Math.random()*cols);
    const fy = Math.floor(Math.random()*rows);
    if(!snake.some(s => s.x===fx && s.y===fy)){
      food = {x:fx, y:fy};
      return;
    }
  }
}

function drawCell(x,y,fillStyle){
  ctx.fillStyle = fillStyle;
  ctx.fillRect(x*size, y*size, size-1, size-1);
}

function draw(){
  ctx.fillStyle = '#071322';
  ctx.fillRect(0,0,canvas.width,canvas.height);

  if(food) drawCell(food.x, food.y, '#ef4444');

  snake.forEach((seg,i)=>{
    const color = i===0 ? '#22c55e' : '#86efac';
    drawCell(seg.x, seg.y, color);
  });
}

function step(){
  if(!running) return;
  const head = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};

  if(head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows){
    gameOver();
    return;
  }

  if(snake.some(s => s.x===head.x && s.y===head.y)){
    gameOver();
    return;
  }

  snake.unshift(head);

  if(food && head.x===food.x && head.y===food.y){
    score += 10;
    document.getElementById('score').textContent = 'النتيجة: ' + score;
    placeFood();
  } else {
    snake.pop();
  }

  draw();
}

function gameOver(){
  running = false;
  clearInterval(gameInterval);
  alert('انتهت اللعبة! نتيجتك: ' + score);
}

function restart(){
  snake = [{x:9,y:9}];
  dir = {x:0,y:0};
  score = 0;
  document.getElementById('score').textContent = 'النتيجة: ' + score;
  placeFood();
  if(gameInterval) clearInterval(gameInterval);
  running = true;
  gameInterval = setInterval(step, speed);
}

window.addEventListener('keydown', (e) => {
  const key = e.key;
  if(key === 'ArrowUp' || key === 'w' || key === 'W'){
    if(dir.y === 1) return; dir = {x:0, y:-1};
  }
  if(key === 'ArrowDown' || key === 's' || key === 'S'){
    if(dir.y === -1) return; dir = {x:0, y:1};
  }
  if(key === 'ArrowLeft' || key === 'a' || key === 'A'){
    if(dir.x === 1) return; dir = {x:-1, y:0};
  }
  if(key === 'ArrowRight' || key === 'd' || key === 'D'){
    if(dir.x === -1) return; dir = {x:1, y:0};
  }

  if(!running){
    running = true;
    if(gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(step, speed);
  }
});

document.getElementById('restartBtn').addEventListener('click', ()=>{ restart(); });

document.getElementById('saveBtn').addEventListener('click', async ()=>{
  const name = prompt('اكتب اسمك لحفظ النتيجة:', 'Player');
  if(!name) return;
  try{
    await fetch(`${API}/scores`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, score })
    });
    await fetchHighScores();
    alert('تم حفظ النتيجة!');
  }catch(err){
    alert('فشل الحفظ');
  }
});

// Init
placeFood();
draw();
fetchHighScores();
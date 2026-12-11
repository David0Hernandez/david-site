/* ==========================================================================
   Pantalla de inicio 8 bits — un chico calvo pinta la firma con spray.
   - Espera a que la persona haga clic o toque una tecla ("press start");
     entonces escribe "welcome" y la pantalla se deshace en píxeles.
   - "saltar" entra directo. Solo aparece la primera vez en la sesión.
   - El sonido suena solo después del primer clic o tecla.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.getElementById('intro');
  if (!root) return;

  var KEY = 'chIntroVisto';
  try { sessionStorage.setItem(KEY, '1'); } catch (e) {}

  var screenEl = root.querySelector('.intro-screen');
  var canvas = root.querySelector('.intro-canvas');
  var ctx = canvas.getContext('2d');
  var ui = root.querySelector('.intro-ui');
  var startBtn = root.querySelector('.intro-start');
  var skipBtn = root.querySelector('.intro-skip');
  var scoreEl = root.querySelector('.intro-score');
  var welcomeEl = root.querySelector('.intro-welcome');
  var WORD = 'welcome';

  /* ---------- datos ---------- */
  var PAL = {"k":"#0b0b0b","h":"#ffdcb3","s":"#e6a46c","S":"#b06d3c","e":"#141414","m":"#7e321a","w":"#efefef","W":"#b9b9b9","b":"#3462a6","B":"#203f72","r":"#f14235","R":"#9c2318","o":"#f4f4f4","g":"#c4c4c4","G":"#6e6e6e","j":"#d8382c","J":"#8f2118","l":"#26323e","L":"#d9efff","z":"#b07850","Z":"#7d4f2e"};
  var SPR = {
    "front": [
      "....................",
      "......kkkkkkkk......",
      ".....khhssssssk.....",
      "....khhsssssssSk....",
      "....kkkkksskkkkk....",
      "...skkLlkkkkLlkkS...",
      "...skkllksskllkkS...",
      "....kzsmszszmzSk....",
      ".....kzsmmmmzSk.....",
      "......kZszszSk......",
      ".......kkSSkk.......",
      ".....kkjwSSwjkk.....",
      "....kjjJwwwwJJJk....",
      "...kjjkJwwwwJkJJk...",
      "...kjjkJwwwwJkJJk...",
      "...kjkjJwwwwJJkJk...",
      "...kjkjJwwwwJJkJk...",
      "...kSkbbbbbbbBkSk...",
      "....kkbbbbbbbBkk....",
      ".....kbbbkkbbBk.....",
      ".....kbbbkkbbBk.....",
      ".....kbbBk.kbBk.....",
      ".....kbbBk.kbBk.....",
      "....krrrrk.krrrrk...",
      "....kooook.kooook...",
      ".....kkkk...kkkk...."
    ],
    "wave0": [
      "....................",
      "......kkkkkkkk......",
      ".....khhssssssk.....",
      "....khhsssssssSkkrk.",
      "....kkkkksskkkkkGgg.",
      "...skkLlkkkkLlkkGgg.",
      "...skkllksskllkkGgg.",
      "....kzsmszszmzSkGgg.",
      ".....kzsmmmmzSk.ksk.",
      "......kZszszSk..kjk.",
      ".......kkSSkk...kjk.",
      ".....kkjwSSwjkk.kjk.",
      "....kjjJwwwwJJJkjJk.",
      "...kjjkJwwwwJkJk....",
      "...kjjkJwwwwJkJk....",
      "...kjkjJwwwwJJJk....",
      "...kjkjJwwwwJJJk....",
      "...kSkbbbbbbbBkk....",
      "....kkbbbbbbbBkk....",
      ".....kbbbkkbbBk.....",
      ".....kbbbkkbbBk.....",
      ".....kbbBk.kbBk.....",
      ".....kbbBk.kbBk.....",
      "....krrrrk.krrrrk...",
      "....kooook.kooook...",
      ".....kkkk...kkkk...."
    ],
    "wave1": [
      "....................",
      "......kkkkkkkk..krk.",
      ".....khhssssssk.Ggg.",
      "....khhsssssssSkGgg.",
      "....kkkkksskkkkkGgg.",
      "...skkLlkkkkLlkkGgg.",
      "...skkllksskllkkksk.",
      "....kzsmszszmzSkkjk.",
      ".....kzsmmmmzSk.kjk.",
      "......kZszszSk..kjk.",
      ".......kkSSkk...kjk.",
      ".....kkjwSSwjkk.kjk.",
      "....kjjJwwwwJJJkjJk.",
      "...kjjkJwwwwJkJk....",
      "...kjjkJwwwwJkJk....",
      "...kjkjJwwwwJJJk....",
      "...kjkjJwwwwJJJk....",
      "...kSkbbbbbbbBkk....",
      "....kkbbbbbbbBkk....",
      ".....kbbbkkbbBk.....",
      ".....kbbbkkbbBk.....",
      ".....kbbBk.kbBk.....",
      ".....kbbBk.kbBk.....",
      "....krrrrk.krrrrk...",
      "....kooook.kooook...",
      ".....kkkk...kkkk...."
    ],
    "paint0": [
      "....................",
      "......kkkkkkkk...r..",
      ".....khhssssssk.Ggg.",
      "....khhsssssssSkGgg.",
      "....khhsssssssSkGgg.",
      "...skssssssssSSkGgg.",
      "...skssssssssSSkksk.",
      "....ksssssssSsSkkjk.",
      ".....sssssssSsk.kjk.",
      "......SSSSSSSk..kjk.",
      ".......kkSSkk...kjk.",
      ".....kkjjSSjjkk.kjk.",
      "....kjjjjjjjjJJkjJk.",
      "...kjjkjjjjjjkJk....",
      "...kjjkjjjjjjkJk....",
      "...kjkjjjjjjjJJk....",
      "...kjkjjjjjjjJJk....",
      "...kSkbbbbbbbBkk....",
      "....kkbbbbbbbBkk....",
      ".....kbbbkkbbBk.....",
      ".....kbbbkkbbBk.....",
      ".....kbbBk.kbBk.....",
      ".....kbbBk.kbBk.....",
      "....rrrrrk.rrrrrk...",
      "....RRRRok.RRRRok...",
      ".....kkkk...kkkk...."
    ],
    "paint1": [
      "....................",
      "......kkkkkkkk......",
      ".....khhssssssk...r.",
      "....khhsssssssSk.Ggg",
      "....khhsssssssSk.Ggg",
      "...skssssssssSSkSGgg",
      "...skssssssssSSkSGgg",
      "....ksssssssSsSk.ksk",
      ".....sssssssSsk..kjk",
      "......SSSSSSSk...kjk",
      ".......kkSSkk....kjk",
      ".....kkjjSSjjkk..kjk",
      "....kjjjjjjjjJJkjJjk",
      "...kjjkjjjjjjkJk....",
      "...kjjkjjjjjjkJk....",
      "...kjkjjjjjjjJJk....",
      "...kjkjjjjjjjJJk....",
      "...kSkbbbbbbbBkk....",
      "....kkbbbbbbbBkk....",
      ".....kbbbkkbbBk.....",
      ".....kbbbkkbbBk.....",
      ".....kbbBk.kbBk.....",
      ".....kbbBk.kbBk.....",
      "....rrrrrk.rrrrrk...",
      "....RRRRok.RRRRok...",
      ".....kkkk...kkkk...."
    ],
    "shake0": [
      "....................",
      "......kkkkkkkk......",
      ".....khhssssssk.....",
      "....khhsssssssSk....",
      "....khhsssssssSk....",
      "...skssssssssSSkSr..",
      "...skssssssssSSkGgg.",
      "....ksssssssSsSkGgg.",
      ".....sssssssSsk.Ggg.",
      "......SSSSSSSk..Ggg.",
      ".......kkSSkk...ksk.",
      ".....kkjjSSjjkk.kjk.",
      "....kjjjjjjjjJJkjJk.",
      "...kjjkjjjjjjkJk....",
      "...kjjkjjjjjjkJk....",
      "...kjkjjjjjjjJJk....",
      "...kjkjjjjjjjJJk....",
      "...kSkbbbbbbbBkk....",
      "....kkbbbbbbbBkk....",
      ".....kbbbkkbbBk.....",
      ".....kbbbkkbbBk.....",
      ".....kbbBk.kbBk.....",
      ".....kbbBk.kbBk.....",
      "....rrrrrk.rrrrrk...",
      "....RRRRok.RRRRok...",
      ".....kkkk...kkkk...."
    ],
    "shake1": [
      "....................",
      "......kkkkkkkk......",
      ".....khhssssssk.....",
      "....khhsssssssSk....",
      "....khhsssssssSk....",
      "...skssssssssSSkS...",
      "...skssssssssSSkS...",
      "....ksssssssSsSk.r..",
      ".....sssssssSsk.Ggg.",
      "......SSSSSSSk..Ggg.",
      ".......kkSSkk...Ggg.",
      ".....kkjjSSjjkk.Ggg.",
      "....kjjjjjjjjJJkksk.",
      "...kjjkjjjjjjkJk....",
      "...kjjkjjjjjjkJk....",
      "...kjkjjjjjjjJJk....",
      "...kjkjjjjjjjJJk....",
      "...kSkbbbbbbbBkk....",
      "....kkbbbbbbbBkk....",
      ".....kbbbkkbbBk.....",
      ".....kbbbkkbbBk.....",
      ".....kbbBk.kbBk.....",
      ".....kbbBk.kbBk.....",
      "....rrrrrk.rrrrrk...",
      "....RRRRok.RRRRok...",
      ".....kkkk...kkkk...."
    ],
    "walk0": [
      "....................",
      "......kkkkkk........",
      ".....khhssssk.......",
      "....khsssssssk......",
      "....kssSssskkkk.....",
      "....ksSSskkkLkk.....",
      "....kssSsssssssk....",
      "....ksssszsmszk.....",
      ".....kSszszszk......",
      "......kkSSskk.......",
      ".......kSSk.........",
      "......kjjjjwk.......",
      ".....kjjjjjjwk......",
      ".....kjjjjkjwk......",
      ".....kjjjkjjjk......",
      ".....kjjJkjkJk......",
      ".....kJJJkSkkk......",
      ".....kbbbbbbBk......",
      ".....kbbbbbbBk......",
      "....kbbbkkbbbBk.....",
      "...kbbBk..kbbBk.....",
      "...kbBk....kbBk.....",
      "..kbBk......kbBk....",
      ".krrrk......krrrrk..",
      ".koook......kooook..",
      "..kkk........kkkk..."
    ],
    "walk1": [
      "....................",
      "......kkkkkk........",
      ".....khhssssk.......",
      "....khsssssssk......",
      "....kssSssskkkk.....",
      "....ksSSskkkLkk.....",
      "....kssSsssssssk....",
      "....ksssszsmszk.....",
      ".....kSszszszk......",
      "......kkSSskk.......",
      ".......kSSk.........",
      "......kjjjjwk.......",
      ".....kjjjjjjwk......",
      ".....kjjjjkjwk......",
      ".....kjjjkjjjk......",
      ".....kjjjkjjJk......",
      ".....kJJJkSJJk......",
      ".....kbbbbbbBk......",
      ".....kbbbbbbBk......",
      "......kbbbbBk.......",
      "......kbbbbBk.......",
      "......kbbkbBk.......",
      "......kbBkbBk.......",
      ".....krrrrrrrk......",
      ".....koooooook......",
      "......kkkkkkk......."
    ]
  };
  var SIG = {"w":76,"h":83,"p":[0,15,1,15,1,16,0,16,1,17,2,17,2,18,1,18,2,19,3,19,3,20,2,20,3,21,4,21,4,22,5,22,5,23,4,23,6,20,6,19,6,18,6,17,5,17,5,16,5,15,4,15,4,14,3,14,3,13,3,12,2,12,2,13,3,15,4,16,5,18,7,19,7,20,8,20,8,21,7,21,8,22,9,22,14,22,14,21,15,21,15,20,15,19,16,19,16,18,16,17,17,17,17,16,17,15,18,15,18,14,18,13,19,13,19,12,19,11,20,11,20,10,21,10,21,9,21,8,22,8,23,8,23,7,24,7,24,8,25,8,25,9,24,9,22,9,21,11,20,12,19,14,18,16,17,18,16,20,15,22,15,23,14,23,14,24,13,24,13,25,14,25,14,26,13,26,13,27,14,27,13,28,13,29,12,29,12,30,13,30,13,31,12,31,12,32,13,32,13,33,12,33,13,34,13,35,14,35,14,36,13,36,13,37,14,37,14,38,15,38,15,39,14,39,15,40,16,40,16,41,15,41,16,42,17,42,18,42,18,43,17,43,19,43,20,43,21,43,21,42,22,42,22,41,23,41,23,40,23,39,24,39,24,38,24,37,24,36,24,35,23,35,23,34,23,33,22,33,22,32,22,31,22,30,22,29,23,29,24,29,24,28,25,28,26,28,26,27,27,27,27,26,29,26,30,26,31,26,31,27,30,27,29,27,28,27,28,28,27,28,27,29,26,29,25,29,24,30,23,30,21,30,20,30,20,31,21,31,21,32,20,32,20,33,21,33,21,34,22,34,22,35,22,36,23,36,23,37,25,37,25,36,25,35,25,34,26,34,26,33,26,32,26,31,26,30,27,30,27,31,27,32,27,34,28,34,29,34,29,33,30,33,30,32,30,31,30,30,30,29,30,28,31,28,32,28,32,27,33,27,34,27,35,27,36,27,37,27,38,27,38,28,37,28,36,28,35,28,34,28,33,28,33,29,32,29,31,29,31,30,32,30,33,30,33,31,34,31,34,32,33,32,33,33,34,33,34,34,33,34,33,35,34,35,34,36,33,36,33,37,34,37,35,37,35,36,36,36,36,35,37,35,37,34,38,34,38,33,38,32,38,31,38,30,38,29,39,29,39,28,40,28,41,28,41,27,42,27,42,26,43,26,44,26,44,25,45,25,45,24,45,23,45,22,45,21,45,20,45,19,45,18,45,17,45,16,45,15,45,14,45,13,45,12,45,11,45,10,45,9,45,8,45,7,45,6,45,5,45,4,45,3,45,2,45,1,45,0,44,0,43,0,43,1,44,1,44,2,43,2,42,2,42,3,43,3,44,3,44,4,43,4,43,5,44,5,44,6,43,6,43,7,44,7,44,8,43,8,43,9,44,9,44,10,44,11,44,12,44,13,44,14,44,15,46,15,46,14,46,13,46,12,46,11,46,10,46,9,46,8,46,7,46,6,46,5,46,4,46,3,46,2,46,1,47,3,47,4,47,5,47,6,47,7,47,8,47,9,48,9,48,10,47,10,47,11,48,11,49,11,49,12,48,12,47,12,47,13,48,13,49,13,50,13,50,14,49,14,48,14,47,14,47,15,49,15,50,15,51,15,51,14,51,16,50,16,52,16,55,16,55,15,55,14,56,14,57,14,57,15,56,15,56,16,57,16,57,17,56,17,55,17,55,18,56,18,57,18,56,19,55,19,55,20,56,20,56,21,55,21,55,22,56,22,56,23,55,23,54,23,54,24,55,24,56,24,56,25,55,25,54,25,53,25,53,26,54,26,55,26,56,26,56,27,55,27,54,27,53,27,52,27,52,28,51,28,50,28,50,27,49,27,48,27,48,26,47,26,46,26,46,25,46,24,46,23,46,22,46,21,46,20,46,19,46,18,46,17,46,16,45,26,45,27,44,27,43,27,43,28,42,28,44,28,45,28,46,28,46,27,47,27,49,28,50,29,51,29,52,29,52,30,51,30,50,30,50,31,51,31,51,32,50,32,49,32,49,33,48,33,48,34,47,34,47,35,46,35,45,35,45,34,45,33,45,32,45,31,45,30,45,29,44,29,44,30,44,31,44,32,44,33,44,34,44,35,44,36,45,36,46,36,47,36,47,37,46,37,45,37,44,37,43,37,42,37,42,36,42,35,41,35,41,34,40,34,40,33,40,32,40,31,40,30,40,29,41,29,41,30,39,30,39,31,39,32,39,33,38,35,38,36,37,36,37,37,36,37,38,37,39,37,39,36,40,36,40,35,41,36,41,37,42,38,43,38,44,38,45,38,46,38,47,38,48,38,48,37,49,37,49,36,50,36,50,35,50,34,50,33,51,33,51,34,51,35,51,37,50,37,50,38,49,38,49,39,48,39,47,39,46,39,45,39,44,39,43,39,42,39,42,40,41,40,41,41,40,41,40,42,39,42,38,42,37,42,37,43,36,43,35,43,34,43,34,44,33,44,32,44,31,44,31,45,30,45,29,45,28,45,28,46,27,46,26,46,25,46,25,47,24,47,23,47,22,47,22,48,21,48,20,48,19,48,19,49,18,49,17,49,16,49,16,50,15,50,15,51,14,51,13,51,13,52,12,52,12,53,13,53,14,53,14,52,15,52,16,52,16,51,17,50,17,52,18,52,19,52,19,51,20,51,21,51,22,51,22,50,23,50,24,50,25,50,25,49,26,49,27,49,27,48,27,47,26,47,28,48,29,48,30,48,30,47,30,46,29,46,31,46,32,46,32,45,33,45,34,45,35,45,35,44,36,44,37,44,38,43,39,43,41,42,42,41,43,41,43,40,44,40,45,40,46,40,47,40,45,41,44,41,44,42,45,42,45,43,44,43,44,44,45,44,45,45,44,45,44,46,45,46,45,47,44,47,44,48,43,48,43,49,44,49,45,49,45,48,45,50,44,50,43,50,43,51,44,51,45,51,45,52,44,52,43,52,43,53,44,53,45,53,44,54,43,54,43,55,44,55,44,56,43,56,42,56,42,57,43,57,44,57,44,58,43,58,42,58,42,59,43,59,44,59,44,60,43,60,42,60,42,61,43,61,44,61,44,62,43,62,42,62,42,63,43,63,43,64,42,64,42,65,43,65,44,65,45,65,45,64,46,64,46,63,46,62,47,62,47,61,48,61,48,60,49,60,49,59,49,58,50,58,50,57,51,57,47,63,45,66,44,66,43,66,42,66,42,67,41,67,41,68,42,68,43,68,43,67,44,67,44,68,43,69,42,69,41,69,41,70,42,70,43,70,42,71,41,71,41,72,40,72,40,73,41,73,42,73,42,72,42,74,41,74,40,74,40,75,41,75,41,76,40,76,40,79,39,79,39,80,40,80,40,81,39,81,39,82,40,82,41,81,36,45,34,46,33,46,32,47,31,47,28,49,26,50,23,51,23,48,20,49,20,52,15,53,24,40,25,39,25,38,26,36,26,35,27,35,28,35,30,35,30,34,31,34,31,33,31,32,31,31,31,35,31,36,30,36,30,37,31,37,31,38,30,38,30,39,31,39,32,38,34,38,48,35,49,34,52,37,53,37,54,37,54,36,55,36,56,36,57,36,57,35,58,35,59,35,59,34,60,34,61,34,61,33,62,33,63,33,64,33,64,32,65,32,66,32,67,32,67,31,68,31,69,31,69,30,70,30,71,30,72,30,72,29,73,29,74,29,75,29,75,28,73,30,70,31,68,32,65,33,63,34,62,34,60,35,58,36,55,37,52,38,51,38,50,39,46,30,46,29,53,28,55,28,56,28,56,29,55,29,54,29,54,30,55,30,63,18,63,17,63,16,64,16,64,15,64,14,64,13,65,13,65,12,65,11,66,11,66,10,66,9,66,8,66,7,67,7,67,8,67,9,67,10,69,10,69,9,70,9,70,8,70,7,71,7,71,6,71,8,70,10,70,11,69,11,69,12,68,12,68,13,69,13,68,14,67,14,67,15,68,15,68,16,67,16,67,17,66,17,66,18,67,18,66,19,66,20,65,20,64,18,64,17,65,15,65,14,66,13,66,12,26,12,25,12,25,11,25,10,25,13,26,13,26,14,25,14,25,15,26,15,25,16,25,17,25,18,24,18,24,19,25,19,25,20,24,20,24,21,25,21,24,22,23,22],"d":[3,21,8,15,41,3,22,36,4,32,47,4,38,37,4,43,28,8,50,58,9,58,36,7,73,30,3]};
  var RED = '#f14235', RED_HI = '#ff7a6a', RED_DK = '#b52a20', MIST = '#4e1712';

  /* ---------- tiempos (ms) ---------- */
  // entra caminando ~1.6 s, agita el spray, pinta ~4 s, gotea, se voltea y espera el clic
  var T = { walk: 600, shake: 2200, paint: 2900, paintEnd: 6900, turn: 7500, text: 8300, wDelay: 400, letter: 170, hold: 1700, exitDur: 1100 };

  /* ---------- PRNG con semilla (mismo resultado siempre) ---------- */
  var seed = 7;
  function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }

  /* ---------- firma: puntos en orden de trazo + bruma de spray ---------- */
  var sigPts = [], sigSet = {};
  for (var i = 0; i < SIG.p.length; i += 2) { sigPts.push([SIG.p[i], SIG.p[i + 1]]); sigSet[SIG.p[i] + ',' + SIG.p[i + 1]] = 1; }
  var mist = sigPts.map(function () {
    if (rnd() > 0.16) return null;
    return [Math.round(rnd() * 4 - 2), Math.round(rnd() * 4 - 2)];
  });
  var drips = [];
  for (i = 0; i < SIG.d.length; i += 3) drips.push({ x: SIG.d[i], y: SIG.d[i + 1], len: SIG.d[i + 2] });

  /* ---------- escena (coordenadas en "pixeles de juego") ---------- */
  var P, W, H, groundY, sigX, sigY, lamp, bg;

  function layout() {
    // clientWidth/Height no se afectan por la animación de encendido (transform)
    var rw = screenEl.clientWidth, rh = screenEl.clientHeight;
    P = Math.max(2, Math.floor(Math.min(rw / 110, rh / 130)));
    W = Math.ceil(rw / P);
    H = Math.ceil(rh / P);
    canvas.width = W; canvas.height = H;
    canvas.style.width = (W * P) + 'px';
    canvas.style.height = (H * P) + 'px';
    groundY = H - Math.max(14, Math.round(H * 0.12));
    sigX = Math.round(W / 2 - SIG.w / 2);
    // en pantallas verticales la firma baja para quedar cerca del chico
    sigY = Math.max(10, Math.round((groundY - 30) / 2 - SIG.h / 2) + 4, groundY - 62 - SIG.h);
    lamp = { x: Math.round(W / 2), y: Math.max(2, sigY - 10) };
    // texto [press start] entre la firma y el piso
    var textY = sigY + SIG.h + (groundY - (sigY + SIG.h)) * 0.42;
    ui.style.top = Math.round(textY * P) + 'px';
    bg = drawBackground();
  }

  /* pared de ladrillo oscura con luz tramada (dither) de una lámpara */
  var BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  function drawBackground() {
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d');
    var img = g.createImageData(W, H), d = img.data;
    var lx = lamp.x, ly = lamp.y + 4, R = Math.max(70, SIG.h * 1.25);
    function put(x, y, hex) {
      var o = (y * W + x) * 4;
      d[o] = parseInt(hex.substr(1, 2), 16); d[o + 1] = parseInt(hex.substr(3, 2), 16); d[o + 2] = parseInt(hex.substr(5, 2), 16); d[o + 3] = 255;
    }
    for (var y = 0; y < H; y++) {
      for (var x = 0; x < W; x++) {
        var dist = Math.sqrt((x - lx) * (x - lx) + (y - ly) * (y - ly) * 1.4);
        var L = Math.max(0, 1 - dist / R);
        var lit = L * 16 > BAYER[y & 3][x & 3];
        var lit2 = L * 40 > BAYER[y & 3][x & 3] + 16;
        if (y >= groundY) {
          // acera
          var edge = y === groundY;
          var crack = (y === groundY + 5 && x % 23 < 9) || ((x + y * 3) % 41 === 0);
          put(x, y, edge ? (lit ? '#303030' : '#262626') : crack ? '#0f0f0f' : (lit ? '#1e1e1e' : '#171717'));
          continue;
        }
        var row = Math.floor(y / 5), off = (row % 2) * 6;
        var mortar = (y % 5 === 4) || ((x + off) % 12 === 11);
        var shade = ((Math.floor((x + off) / 12) * 7 + row * 3) % 5 === 0);
        var col = mortar ? (lit ? '#121212' : '#0b0b0b')
          : lit2 ? '#242424' : lit ? (shade ? '#1b1b1b' : '#1e1e1e') : (shade ? '#121212' : '#151515');
        put(x, y, col);
      }
    }
    g.putImageData(img, 0, 0);
    // tags viejos y descoloridos en la pared (muy tenues)
    g.fillStyle = '#1d1d1d';
    var marks = [[0.12, 0.30], [0.84, 0.22], [0.2, 0.7], [0.78, 0.62]];
    marks.forEach(function (m, k) {
      var mx = Math.round(W * m[0]), my = Math.round(groundY * m[1]);
      if (Math.abs(mx - W / 2) < SIG.w / 2 + 8) return;
      if (k % 2) { // X
        for (var t = 0; t < 5; t++) { g.fillRect(mx + t, my + t, 1, 1); g.fillRect(mx + 4 - t, my + t, 1, 1); }
      } else {     // carita
        g.fillRect(mx, my, 7, 1); g.fillRect(mx, my + 6, 7, 1); g.fillRect(mx, my, 1, 7); g.fillRect(mx + 6, my, 1, 7);
        g.fillRect(mx + 2, my + 2, 1, 1); g.fillRect(mx + 4, my + 2, 1, 1); g.fillRect(mx + 2, my + 4, 3, 1);
      }
    });
    // lámpara colgante
    g.fillStyle = '#2b2b2b'; g.fillRect(lamp.x, 0, 1, lamp.y);
    g.fillStyle = '#3a3a3a'; g.fillRect(lamp.x - 3, lamp.y, 7, 1); g.fillRect(lamp.x - 4, lamp.y + 1, 9, 1);
    g.fillStyle = '#5a5a5a'; g.fillRect(lamp.x - 4, lamp.y + 2, 9, 1);
    g.fillStyle = '#ffe9a8'; g.fillRect(lamp.x - 1, lamp.y + 3, 3, 1);
    return c;
  }

  function drawSprite(name, x, y, flip) {
    var rows = SPR[name];
    for (var yy = 0; yy < rows.length; yy++) {
      var row = rows[yy];
      for (var xx = 0; xx < row.length; xx++) {
        var ch = row.charAt(xx);
        if (ch === '.') continue;
        ctx.fillStyle = PAL[ch];
        ctx.fillRect(Math.round(x + (flip ? row.length - 1 - xx : xx)), Math.round(y + yy), 1, 1);
      }
    }
  }

  /* ---------- sonido (solo después de un clic o tecla) ---------- */
  var ac = null;
  function blip(freq, at, dur) {
    if (!ac) return;
    var o = ac.createOscillator(), gn = ac.createGain();
    o.type = 'square'; o.frequency.value = freq;
    gn.gain.setValueAtTime(0.0001, at);
    gn.gain.exponentialRampToValueAtTime(0.05, at + 0.005);
    gn.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(gn).connect(ac.destination); o.start(at); o.stop(at + dur + 0.02);
  }
  function chime() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC(); var t0 = ac.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, k) {
        var o = ac.createOscillator(), gn = ac.createGain();
        o.type = 'square'; o.frequency.value = f;
        gn.gain.setValueAtTime(0.0001, t0 + k * 0.07);
        gn.gain.exponentialRampToValueAtTime(0.07, t0 + k * 0.07 + 0.01);
        gn.gain.exponentialRampToValueAtTime(0.0001, t0 + k * 0.07 + (k === 3 ? 0.32 : 0.09));
        o.connect(gn).connect(ac.destination);
        o.start(t0 + k * 0.07); o.stop(t0 + k * 0.07 + 0.35);
      });
      // ráfaga corta de spray (ruido)
      var len = Math.floor(ac.sampleRate * 0.12), buf = ac.createBuffer(1, len, ac.sampleRate), ch = buf.getChannelData(0);
      for (var n = 0; n < len; n++) ch[n] = (Math.random() * 2 - 1) * (1 - n / len);
      var src = ac.createBufferSource(), fl = ac.createBiquadFilter(), gg = ac.createGain();
      src.buffer = buf; fl.type = 'highpass'; fl.frequency.value = 2500; gg.gain.value = 0.05;
      src.connect(fl).connect(gg).connect(ac.destination); src.start(t0);
      // un blip por cada letra de "welcome"
      for (var L = 0; L < WORD.length; L++) blip(880 + L * 70, t0 + T.wDelay / 1000 + L * T.letter / 1000, 0.05);
      blip(1318.5, t0 + T.wDelay / 1000 + WORD.length * T.letter / 1000 + 0.05, 0.25);
    } catch (e) {}
  }

  /* ---------- animación ---------- */
  var t0 = null, exiting = false, done = false, raf, welcomeAt = null, nowT = 0;
  var boy = { x: -24 };

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }

  function frame(now) {
    if (t0 === null) t0 = now;
    var t = now - t0;
    nowT = t;
    if (exiting) return;
    if (welcomeAt !== null) {
      var wt = t - welcomeAt - T.wDelay;
      var n = wt < 0 ? 0 : (T.letter ? Math.min(WORD.length, Math.floor(wt / T.letter) + 1) : WORD.length);
      // las letras que faltan ocupan su espacio (invisibles) para que la palabra no se corra
      if (welcomeEl.getAttribute('data-n') !== String(n)) {
        welcomeEl.setAttribute('data-n', n);
        welcomeEl.innerHTML = '<span>' + WORD.slice(0, n) + '</span><span style="visibility:hidden">' + WORD.slice(n) + '</span>';
      }
      if (wt >= WORD.length * T.letter + T.hold) { exit(); return; }
    }
    render(t);
    raf = requestAnimationFrame(frame);
  }

  var lastT = 0;
  function render(t) {
    var dt = Math.min(64, Math.max(0, t - lastT)); lastT = t;
    ctx.drawImage(bg, 0, 0);
    var spriteY = groundY - 25; // la última fila del sprite queda sobre el borde de la acera

    // cuántos pixeles de la firma van pintados
    var k = t < T.paint ? 0 : Math.floor(sigPts.length * ease((t - T.paint) / (T.paintEnd - T.paint)));
    if (t >= T.paintEnd) k = sigPts.length;

    // bruma + firma
    for (var i = 0; i < k; i++) {
      var m = mist[i];
      if (m) { var mx = sigPts[i][0] + m[0], my = sigPts[i][1] + m[1]; if (!sigSet[mx + ',' + my]) { ctx.fillStyle = MIST; ctx.fillRect(sigX + mx, sigY + my, 1, 1); } }
    }
    for (i = 0; i < k; i++) {
      ctx.fillStyle = (i > k - 6 && k < sigPts.length) ? RED_HI : RED;
      ctx.fillRect(sigX + sigPts[i][0], sigY + sigPts[i][1], 1, 1);
    }

    // goteo cuando termina de pintar
    if (t > T.paintEnd - 200) {
      var dp = ease((t - (T.paintEnd - 200)) / 1000);
      drips.forEach(function (dr, n) {
        var L = Math.round(dr.len * clamp(dp * (1 + (n % 3) * 0.2), 0, 1));
        ctx.fillStyle = RED_DK;
        for (var j = 1; j <= L; j++) ctx.fillRect(sigX + dr.x, sigY + dr.y + j, 1, 1);
        if (L > 1) { ctx.fillStyle = RED; ctx.fillRect(sigX + dr.x, sigY + dr.y + L, 1, 1); }
      });
    }

    // el chico
    var target = k > 0 && k < sigPts.length ? sigPts[k - 1] : null;
    var startX = sigX + sigPts[0][0] - 12;
    var endX = clamp(sigX + SIG.w + 4, 2, W - 22);
    var name, flip = false;
    if (t < T.walk) { boy.x = -24; name = 'walk0'; }
    else if (t < T.shake) {
      var wp = (t - T.walk) / (T.shake - T.walk);
      boy.x = -24 + (startX + 24) * wp;
      name = Math.floor(t / 150) % 2 ? 'walk1' : 'walk0';
    } else if (t < T.paint) {
      boy.x = startX; name = Math.floor(t / 90) % 2 ? 'shake1' : 'shake0';
    } else if (t < T.turn) {
      var want = target ? clamp(sigX + target[0] - 17, 2, W - 22) : boy.x;
      boy.x += clamp(want - boy.x, -dt * 0.06, dt * 0.06);
      name = Math.floor(t / 120) % 2 ? 'paint1' : 'paint0';
    } else {
      boy.x += clamp(endX - boy.x, -dt * 0.045, dt * 0.045);
      name = Math.abs(endX - boy.x) > 0.5 ? (Math.floor(t / 150) % 2 ? 'walk1' : 'walk0') : (Math.floor(t / (welcomeAt !== null ? 180 : 320)) % 2 ? 'wave1' : 'wave0');
    }
    // en el welcome el chico salta de alegría
    var hop = (welcomeAt !== null && name.indexOf('wave') === 0 && Math.floor((t - welcomeAt) / 220) % 2) ? -2 : 0;
    if (t >= T.walk) drawSprite(name, boy.x, spriteY + hop, flip);

    // chorro de spray: de la boquilla al punto que pinta
    if (target && name.indexOf('paint') === 0) {
      var nx = boy.x + 17 + (name === 'paint1' ? 1 : 0), ny = spriteY + 1 + (name === 'paint1' ? 1 : 0);
      var tx = sigX + target[0], ty = sigY + target[1];
      for (var s = 0; s < 9; s++) {
        var q = Math.pow(rnd(), 0.6);
        var px = nx + (tx - nx) * q + (rnd() * 3 - 1.5) * q, py = ny + (ty - ny) * q + (rnd() * 3 - 1.5) * q;
        ctx.fillStyle = rnd() < 0.5 ? RED_HI : (rnd() < 0.5 ? RED : '#ffffff');
        ctx.fillRect(Math.round(px), Math.round(py), 1, 1);
      }
    }

    // puntaje: 10 por pixel pintado
    scoreEl.textContent = ('000000' + k * 10).slice(-6);
    if (t >= T.text && !root.classList.contains('show-start')) root.classList.add('show-start');
  }

  /* ---------- press start: clic o tecla ---------- */
  function press() {
    if (exiting || welcomeAt !== null) return;
    chime();
    // si todavía está pintando, la firma se termina al instante
    if (t0 === null) { t0 = performance.now() - T.turn; nowT = T.turn; }
    else if (nowT < T.turn) { t0 -= (T.turn - nowT); nowT = T.turn; }
    boy.x = clamp(sigX + SIG.w + 4, 2, W - 22); lastT = nowT;
    welcomeAt = Math.max(nowT, T.turn);
    root.classList.add('show-start', 'show-welcome');
  }

  /* ---------- salida: la pantalla se deshace en bloques ---------- */
  function exit() {
    if (exiting) return;
    exiting = true;
    cancelAnimationFrame(raf);

    var vw = window.innerWidth, vh = window.innerHeight;
    var cover = document.createElement('canvas');
    cover.className = 'intro-cover';
    cover.width = vw; cover.height = vh;
    var cx = cover.getContext('2d');
    cx.imageSmoothingEnabled = false;
    cx.fillStyle = '#000'; cx.fillRect(0, 0, vw, vh);
    var r = canvas.getBoundingClientRect();
    try { cx.drawImage(canvas, r.left, r.top, r.width, r.height); } catch (e) {}
    root.appendChild(cover);
    screenEl.style.visibility = 'hidden';

    var B = Math.max(16, P * 4);
    var cols = Math.ceil(vw / B), rows = Math.ceil(vh / B), cells = [];
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) cells.push([x, y]);
    for (var i = cells.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = cells[i]; cells[i] = cells[j]; cells[j] = tmp; }
    var start = null, cleared = 0;
    function step(now) {
      if (start === null) start = now;
      var p = Math.min(1, (now - start) / T.exitDur);
      var upto = Math.floor(cells.length * p);
      for (; cleared < upto; cleared++) cx.clearRect(cells[cleared][0] * B, cells[cleared][1] * B, B, B);
      if (p < 1) requestAnimationFrame(step); else finish();
    }
    requestAnimationFrame(step);
  }

  function finish() {
    if (done) return;
    done = true;
    document.documentElement.classList.remove('intro-on');
    root.remove();
    window.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', onResize);
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); exit(); return; }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(); }
  }
  function onResize() { if (!exiting) layout(); }

  root.addEventListener('click', press);
  window.addEventListener('keydown', onKey);
  window.addEventListener('resize', onResize);
  skipBtn.addEventListener('click', function (e) { e.stopPropagation(); exit(); });
  startBtn.addEventListener('click', function (e) { e.stopPropagation(); press(); });

  layout();
  raf = requestAnimationFrame(frame);
})();

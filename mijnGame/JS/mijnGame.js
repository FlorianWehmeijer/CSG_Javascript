var zombiePlaatje;
var zombiePlaatje2;
var spelerPlaatje;
var kogelPlaatje;
var kogelPlaatje2;
var pistolPlaatje;

function preload() {
    zombiePlaatje = loadImage('images/Zombie.png');
    zombiePlaatje2 = loadImage('images/Zombie2.png');
    spelerPlaatje = loadImage('images/Speler.png');
    kogelPlaatje = loadImage('images/Bullet.png');
    kogelPlaatje2 = loadImage('images/Bullet2.png');
    pistolPlaatje = loadImage('images/pistol.png');
}

function setup() {
  canvas = createCanvas(1200,800);
  canvas.parent('processing');
  frameRate(60);

  spel = new Spel();
  spel.nieuwSpel();
}

function keyPressed() {
  spel.verwerkInvoer();
}

function draw() {
  spel.teken();
}
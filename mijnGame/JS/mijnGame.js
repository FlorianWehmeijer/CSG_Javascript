var normaleZombiePlaatje;
var normaleZombiePlaatje2;
var groteZombiePlaatje;
var groteZombiePlaatje2;
var eindBaasZombiePlaatje;
var eindBaasZombiePlaatje2;
var spelerPlaatje;
var kogelPlaatje;
var kogelPlaatje2;
var pistolPlaatje;
var hartIcoon;
var mapAchtergrond;
var crosshair;
var bekerIcoon;
var paintStroke;
var bloedSpetter;
var homeScreenAchtergrond;
var hulpMenuAchtergrond;
var verlorenSchermAchtergrond;
var winSchermAchtergrond;


function preload() {
    normaleZombiePlaatje = loadImage('images/Zombie.png');
    normaleZombiePlaatje2 = loadImage('images/Zombie2.png');
    groteZombiePlaatje = loadImage('images/BigZombie.png');
    groteZombiePlaatje2 = loadImage('images/BigZombie2.png');
    eindBaasZombiePlaatje = loadImage('images/BossZombie.png');
    eindBaasZombiePlaatje2 = loadImage('images/BossZombie2.png');
    spelerPlaatje = loadImage('images/Speler.png');
    kogelPlaatje = loadImage('images/Bullet.png');
    kogelPlaatje2 = loadImage('images/Bullet2.png');
    pistolPlaatje = loadImage('images/pistol.png');
    hartIcoon = loadImage('images/heartIcon.jpg');
    mapAchtergrond = loadImage('images/map.png');
    crosshair = loadImage('images/crosshair.png');
    bekerIcoon = loadImage('images/trophyIcon.png');
    paintStroke = loadImage('images/paintStroke.png');
    bloedSpetter = loadImage('images/bloodSpot.png');
    homeScreenAchtergrond = loadImage('images/homeScreenAchtergrond.png');
    hulpMenuAchtergrond = loadImage('images/hulpmenuAchtergrond.png');
    verlorenSchermAchtergrond = loadImage('images/verlorenSchermAchtergrond.png');
    winSchermAchtergrond = loadImage('images/winSchermAchtergrond.png');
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
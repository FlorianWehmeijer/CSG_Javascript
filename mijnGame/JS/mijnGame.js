var normaleZombiePlaatje;
var normaleZombiePlaatje2;
var groteZombiePlaatje;
var groteZombiePlaatje2;
var eindBaasZombiePlaatje;
var eindBaasZombiePlaatje2;
var spelerPlaatje;
var spelerPlaatje2;
var kogelPlaatje;
var arAmmoPlaatje;
var pistolAmmoPlaatje;
var pistolPlaatje;
var arPlaatje;
var hartIcoon;
var mapAchtergrond;
var crosshair;
var bekerIcoon;
var paintStroke;
var bloedSpetter;
var homeScreenAchtergrond;
var hulpMenuAchtergrond;
var hulpMenuAchtergrondTekst;
var verlorenSchermAchtergrond;
var winSchermAchtergrond;
var winSchermAchtergrondTekst;
var playIcon;
var settingIcon;
var WASDicon;
var storeIcon;
var reloadIcon;
var pauseIcon;
var AimIcon;
var muisKlikIcon;
var plaatjePijl;


function preload() {
    normaleZombiePlaatje = loadImage('images/Zombie.png');
    normaleZombiePlaatje2 = loadImage('images/Zombie2.png');
    groteZombiePlaatje = loadImage('images/BigZombie.png');
    groteZombiePlaatje2 = loadImage('images/BigZombie2.png');
    eindBaasZombiePlaatje = loadImage('images/BossZombie.png');
    eindBaasZombiePlaatje2 = loadImage('images/BossZombie2.png');
    spelerPlaatje = loadImage('images/Speler.png');
    spelerPlaatje2 = loadImage('images/Speler2.png');
    kogelPlaatje = loadImage('images/Bullet.png');
    pistolPlaatje = loadImage('images/pistol.png');
    arPlaatje = loadImage('images/assaultRifle.png');
    pistolAmmoPlaatje = loadImage('images/pistolAmmo.png');
    arAmmoPlaatje = loadImage('images/arAmmo.png');
    hartIcoon = loadImage('images/heartIcon.jpg');
    mapAchtergrond = loadImage('images/map.png');
    crosshair = loadImage('images/crosshair.png');
    bekerIcoon = loadImage('images/trophyIcon.png');
    paintStroke = loadImage('images/paintStroke.png');
    bloedSpetter = loadImage('images/bloodSpot.png');
    homeScreenAchtergrond = loadImage('images/homeScreenAchtergrond.png');
    hulpMenuAchtergrond = loadImage('images/hulpmenuAchtergrond.png');
    hulpMenuAchtergrondTekst = loadImage('images/hulpmenuAchtergrondTekst.png');
    verlorenSchermAchtergrond = loadImage('images/verlorenSchermAchtergrond.png');
    winSchermAchtergrond = loadImage('images/winSchermAchtergrond.png');
    winSchermAchtergrondTekst = loadImage('images/winSchermAchtergrondTekst.png');
    playIcon =  loadImage('images/playIcon.png');
    settingIcon = loadImage('images/settingsIcon.png');
    reloadIcon = loadImage('images/realodIcon.png');
    WASDicon = loadImage('images/WASD.png');
    storeIcon = loadImage('images/Store icon.png');
    AimIcon = loadImage('images/aimIcon.png');
    muisKlikIcon = loadImage('images/mouseClickIcon.png');
    pauseIcon = loadImage('images/pauseIcon.png');
    plaatjePijl = loadImage('images/pijl.png');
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

class Spel {
  constructor() {
    this.wave = null;
    this.score = null;
    this.toestand = null;
    this.speler = new Speler();
    this.aantalZombies = null;
    this.aantalGespawndeZombies = null;
    this.maxAantalZombies = null;
    this.aantalbeginZombies = 5;
    this.aantalBeginMaxZombies = 8;
    this.currentTime = null;
    this.laasteKeerGespawned = -1000;
    this.laasteKeerGespawnedGroteZombie = -1000;
    this.spawnDelay = 1000;
    this.spawnDelayGroteZombie = 2000;
    this.laatsteSchot = -1000;
    this.schietDelay = 500;
    this.waveBerichtStart = 0;
    this.waveBerichtTijd = 2500;
    this.highscore = 0;
    this.hoogstewave = 0;
    this.damageNormaleZombie = 20;
    this.damageGroteZombie = 30;
    this.killScoreNormaleZombie = 100;
    this.killScoreGroteZombie = 250;
    this.ammo = 12;
    this.maxAmmo = 12;
    this.reloadStart = 0;
    this.reloadDelay = 2000;
    this.reloaden = false;
  }

  nieuwSpel() {
    this.wave = 0;
    this.score = 0;
    this.toestand = 'homescreen';
    this.speler.x = 600;
    this.speler.y = 400;
    this.nieuwWave();
    this.speler.health = 100;
    this.ammo = this.maxAmmo;
  }

  nieuwWave() {
    this.wave += 1;
    this.zombieLijst = [];
    this.kogelLijst = [];
    this.aantalZombies = this.aantalbeginZombies*this.wave;
    this.maxAantalZombies = this.aantalBeginMaxZombies+floor(this.wave*8);
    this.aantalGespawndeZombies = this.aantalZombies;
    for (var b = 0;b<this.aantalZombies;b++) {
      this.zombieLijst.push(new Zombie(60,0.75,1,this.damageNormaleZombie,this.killScoreNormaleZombie,'klein',this.speler));
    }
    if (this.wave == 10) {
      this.zombieLijst.push(new Zombie(150,0.5,5,this.damageNormaleZombie,this.killScoreNormaleZombie,'eindBaas',this.speler));
    }
    this.waveBerichtStart = millis();
  }
  
  schiet() {
    this.kogelLijst.push(new Kogel(this.speler.x,this.speler.y,mouseX,mouseY));
  }

  reload() {
    if (this.reloadStart == 0) {
      this.reloadStart = millis();
      this.reloaden = true;
    }
  }

  reloadUpdate() {
    if (this.reloaden == true) {
      if (this.currentTime - this.reloadStart > this.reloadDelay) {
        this.ammo = this.maxAmmo;
        this.reloadStart = 0;
        this.reloaden = false;
      }
    }
  }

  update() {
    for (var b = 0;b<this.zombieLijst.length;b++) {
      this.zombieLijst[b].beweeg();
      this.zombieLijst[b].wordtGeraakt();
      }
      if (this.toestand == 'spelen') {
        if (this.aantalGespawndeZombies < this.maxAantalZombies) {
          if (this.currentTime - this.laasteKeerGespawned > this.spawnDelay) {
            this.zombieLijst.push(new Zombie(60,0.75,1,this.damageNormaleZombie,this.killScoreNormaleZombie,'klein',this.speler));
            this.aantalZombies ++;
            this.aantalGespawndeZombies ++;
            this.laasteKeerGespawned = millis();
          }
          if (this.wave >= 3 && this.currentTime - this.laasteKeerGespawnedGroteZombie > this.spawnDelayGroteZombie) {
            this.zombieLijst.push(new Zombie(100,0.5,3,this.damageGroteZombie,this.killScoreGroteZombie,'groot',this.speler));
            this.aantalZombies ++;
            this.aantalGespawndeZombies ++;
            this.laasteKeerGespawnedGroteZombie = millis();
          }
        }
      }
      if (mouseIsPressed == true) {
        if (this.currentTime - this.laatsteSchot > this.schietDelay && this.ammo > 0 && this.reloaden == false) {
          this.schiet();
          this.laatsteSchot = millis();
          this.ammo --;
        }
      }
      this.reloadUpdate();
      for (var i = 0; i < this.kogelLijst.length; i++) {
        this.kogelLijst[i].beweeg();
        for (var j = 0; j < this.zombieLijst.length; j++) {
          if (this.kogelLijst[i].wordtGeraakt(this.zombieLijst[j])) {
            this.zombieLijst[j].health--;
            this.kogelLijst.splice(i,1);
            if (this.zombieLijst[j].health <= 0) {
              this.zombieLijst.splice(j,1);
              this.aantalZombies --;
              this.score += 100;
            }
            break;
          }
        }
      }
      this.updatehighscore();
      this.speler.beweeg();
      if (this.speler.health <= 0) {
        this.toestand = 'einde'
      }
      if (this.zombieLijst.length == 0 && this.aantalGespawndeZombies >= this.maxAantalZombies && this.wave < 10) {
        this.nieuwWave();
      }
      if (this.zombieLijst.length == 0 && this.wave == 10) {
        this.toestand = 'gewonnen';
      }
  }

  updatehighscore() {
    if (this.score > this.highscore) {
      this.highscore = this.score;
    }
    if (this.wave > this.hoogstewave) {
      this.hoogstewave = this.wave;
    }
  }

  verwerkInvoer() {
    console.log('key: '+key+'   keyCode: '+keyCode);

    if (this.toestand == 'homescreen') {
      // Spatie
      if (keyCode == 32) {
        this.toestand = 'spelen';
      }
    }

    if (this.toestand == 'spelen') {
      if (keyCode == 82) {
        this.reload();
      }
    }

    if (keyCode == 27) {
      noLoop();
    }

    if (this.toestand == 'spelen') {
      if (key == 'v') {
        this.toestand = 'einde';
      }
    }

    if (this.toestand == 'einde') {
      if (key == 'n') {
        this.nieuwSpel();
      }
    }
  }

  tekenTekst(x,y,tekst,kleur,grootte,tekstAlign) {
    push();
    textStyle(BOLD);
    fill(kleur);
    textSize(grootte);
    textAlign(tekstAlign,CENTER);
    text(tekst,x,y,canvas.width,canvas.height);
    pop();
  }

  tekenKnop(x,y,breedte,hoogte,tekst,toestand,nieuwSpel) {
    push();
    fill('white');
    rect(x, y, breedte, hoogte);

    fill('black');
    textSize(25);
    textAlign(CENTER, CENTER);
    text(tekst, x+0.5*breedte, y+0.5*hoogte);

    if (mouseIsPressed == true && mouseX > x && mouseX < x+breedte && mouseY > y && mouseY < y+hoogte) {
      this.toestand = toestand;
      if (nieuwSpel == 'true') {
        this.nieuwSpel();
      }
    }
    pop();
  }

  tekenHomeScreen() {
    background('#fec013');
    this.tekenTekst(0,0,'Klaar voor het spel?\nDruk spatie om te starten','black',20,CENTER);
    if (this.highscore > 0) {
      this.tekenTekst(400,-200,'HighScore: '+this.highscore+'\nHoogsteWave:'+this.hoogstewave,'black',20,CENTER);
    }
    this.tekenKnop(500,300,200,60,'START','spelen');
    this.tekenKnop(1100,700,50,50,'?','hulpmenu');
  }

  tekenHulpMenu() {
    background('#fec013');
    rect(75,75,1050,650);
    this.tekenTekst(0,0,'HULPMENU','black',20,CENTER);
    this.tekenKnop(100,100,50,50,'↩','homescreen');
  }

  tekenSpeelScherm() {
    image(mapAchtergrond, 600, 400, width, height);
      for (var b = 0;b<this.zombieLijst.length;b++) {
      this.zombieLijst[b].teken();
      }
      for (var i = 0; i < this.kogelLijst.length; i++) {
        this.kogelLijst[i].teken();
      }
    this.speler.teken();
    image(crosshair,mouseX,mouseY,75,75);
    this.tekenAmmoCounter();
    this.tekenHealthBar();
    this.tekenScorebord();
    if (this.currentTime - this.waveBerichtStart < this.waveBerichtTijd) {
        this.tekenWaveBericht();
      }
  }

  tekenAmmoCounter() {
    push();
    fill(0,0,0,200);
    stroke("Yellow");
    strokeWeight(3);
    quad(950,775,1000,650,1175,650,1150,775);
    image(pistolPlaatje,1075,700,150,150);
    quad(1010,650,1030,600,1170,600,1160,650);
    strokeWeight(1);
    if (this.reloaden == true) {
      noStroke();
      this.tekenTekst(495,226,'reloaden','white',25,CENTER);
    }
    else {
      this.tekenTekst(448,226,this.ammo,'white',28,CENTER);
      image(kogelPlaatje2,1120,625,40,40);
      image(kogelPlaatje2,1140,625,40,40);
      noStroke();
      this.tekenTekst(478,226, '  / ' + this.maxAmmo,'lightgrey',22,CENTER);
      fill(255, 255, 0);
      rect(975,755,(160/12*this.ammo),12);
    }
    noStroke();
    fill(255, 255, 0,100);
    rect(975,755,160,12);
    pop();
  }

  tekenHealthBar() {
    push();
    stroke(192, 192, 192,180);
    strokeWeight(1);
    fill(0,0,0,150);
    rect(920,25,250,30,10);
    image(hartIcoon,1170,40,50,50);
    stroke("black");
    fill(209, 0, 28);
    rect((1050-(120/100*this.speler.health)),32.5,(120/100*this.speler.health),15,20);
    fill(209, 0, 28,150);
    rect(930,32.5,120,15,20);
    this.tekenTekst(502,-359,this.speler.health + ' / ' + this.speler.maxhealth,'white',18,CENTER);
    pop();
  }

  tekenScorebord() {
    push();
    stroke(192, 192, 192,180);
    strokeWeight(1);
    fill(0,0,0,150);
    rect(40,20,310,40,10);
    image(bekerIcoon,40,40,60,60);
    strokeWeight(0.5);
    this.tekenTekst(-492,-360,'SCORE: ','white',20,CENTER);
    this.tekenTekst(150,-360,this.score,'yellow',22,LEFT);
    this.tekenTekst(-330,-360,'WAVE: ','white',20,CENTER);
    this.tekenTekst(305,-360,this.wave,'yellow',22,LEFT);
    pop();
  }

  tekenWaveBericht() {
    push();
    scale(0.8);
    translate(150,0);
    image(bloedSpetter,435,200,350,300);
    image(bloedSpetter,580,200,400,300);
    image(bloedSpetter,700,220,500,400);
    image(paintStroke,600,200,500,300);
    stroke(192, 192, 192,180);
    strokeWeight(3);
    this.tekenTekst(0,-200,'WAVE ' + this.wave,'white',70,CENTER);
    pop();
  }

  tekenEindScherm() {
    background('#B50016');
    this.tekenTekst(0,0,'Je bent doodgegaan!\nJe score: '+this.score+'.\n\nDruk op n om een nieuw spel te starten','white',20,CENTER);
    this.tekenKnop(450,50,300,60,'Terug naar startscherm',null,'true');
  }

  tekenWinScherm() {
    background('#B50016');
    this.tekenTekst(0,0,'Je hebt gewonnen!\nJe score: '+this.score+'.\n\nDruk op n om een nieuw spel te starten','white',20,CENTER);
    this.tekenKnop(450,50,300,60,'Terug naar startscherm',null,'true');
  }

  teken() {
    this.currentTime = millis();
    if (this.toestand == 'homescreen') {
      this.tekenHomeScreen();
    }
    if (this.toestand == 'hulpmenu') {
      this.tekenHulpMenu();
    }
    if (this.toestand == 'spelen') {
      this.update();
      this.tekenSpeelScherm();
    }
    if (this.toestand == 'einde') {
      this.tekenEindScherm();
    }
    if (this.toestand == 'gewonnen') {
      this.tekenWinScherm();
    }
  }
}

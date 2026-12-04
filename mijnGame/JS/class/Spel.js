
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
      this.zombieLijst.push(new Zombie(50,0.75,1,this.damageNormaleZombie,this.killScoreNormaleZombie));
    }
    if (this.wave == 10) {
      this.zombieLijst.push(new Zombie(150,0.5,5,this.damageNormaleZombie,this.killScoreNormaleZombie));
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
      this.zombieLijst[b].beweeg(this.speler);
      this.zombieLijst[b].wordtGeraakt(this.speler);
      }
      if (this.toestand == 'spelen') {
        if (this.aantalGespawndeZombies < this.maxAantalZombies) {
          if (this.currentTime - this.laasteKeerGespawned > this.spawnDelay) {
            this.zombieLijst.push(new Zombie(50,0.75,1,this.damageNormaleZombie,this.killScoreNormaleZombie));
            this.aantalZombies ++;
            this.aantalGespawndeZombies ++;
            this.laasteKeerGespawned = millis();
          }
          if (this.wave >= 3 && this.currentTime - this.laasteKeerGespawnedGroteZombie > this.spawnDelayGroteZombie) {
            this.zombieLijst.push(new Zombie(80,0.5,3,this.damageGroteZombie,this.killScoreGroteZombie));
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

  tekenScorebord() {
    push();
    noStroke();
    fill('#EEEEEE');
    rect(0,0,canvas.width,24);
    fill('black');
    textSize(16);
    textAlign(LEFT);
    text('Score: '+this.score + '   Wave '+this.wave,10,20);
    textAlign(RIGHT);
    text(this.speler.health + '/' + this.speler.maxhealth + ' ❤️',canvas.width - 5,17.5);
    pop();
  }

  tekenTekst(x,y,tekst,kleur,grootte) {
    push();
    textStyle(BOLD);
    fill(kleur);
    textSize(grootte);
    textAlign(CENTER,CENTER);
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
    this.tekenTekst(0,0,'Klaar voor het spel?\nDruk spatie om te starten','black',20);
    if (this.highscore > 0) {
      this.tekenTekst(400,-200,'HighScore: '+this.highscore+'\nHoogsteWave:'+this.hoogstewave,'black',20);
    }
    this.tekenKnop(500,300,200,60,'START','spelen');
    this.tekenKnop(1100,700,50,50,'?','hulpmenu');
  }

  tekenHulpMenu() {
    background('#fec013');
    rect(75,75,1050,650);
    this.tekenTekst(0,0,'HULPMENU','black',20);
    this.tekenKnop(100,100,50,50,'↩','homescreen');
  }

  tekenSpeelScherm() {
    background('#38dd5c');
    this.tekenScorebord();
    this.tekenAmmoCounter();
    // this.tekenTekst(475,220,this.ammo,'black',40);
    // this.tekenTekst(510,230,'/','black',60);
    // this.tekenTekst(540,240,this.maxAmmo,'black',40);
    // image(pistolPlaatje,1100,700,140,140);
  }

  tekenAmmoCounter() {
    push();
    fill('black');
    stroke("Yellow");
    strokeWeight(3);
    quad(950,775,1000,650,1175,650,1150,775);
    image(pistolPlaatje,1075,700,150,150);
    quad(1010,650,1030,600,1170,600,1160,650);
    strokeWeight(1);
    this.tekenTekst(448,226,this.ammo,'white',28);
    image(kogelPlaatje2,1120,625,40,40)
    image(kogelPlaatje2,1140,625,40,40)
    noStroke();
    this.tekenTekst(478,226, '  / ' + this.maxAmmo,'lightgrey',22);
    fill(255, 255, 0);
    rect(975,755,(160/12*this.ammo),12);
    fill(255, 255, 0,100);
    rect(975,755,160,12);
    pop();
  }

  tekenEindScherm() {
    background('#B50016');
    this.tekenTekst(0,0,'Je bent doodgegaan!\nJe score: '+this.score+'.\n\nDruk op n om een nieuw spel te starten','white',20);
    this.tekenKnop(450,50,300,60,'Terug naar startscherm',null,'true');
  }

  tekenWinScherm() {
    background('#B50016');
    this.tekenTekst(0,0,'Je hebt gewonnen!\nJe score: '+this.score+'.\n\nDruk op n om een nieuw spel te starten','white',20);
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
      if (this.currentTime - this.waveBerichtStart < this.waveBerichtTijd) {
        this.tekenTekst(0,-200,'wave ' + this.wave,'black',100);
      }
      for (var b = 0;b<this.zombieLijst.length;b++) {
      this.zombieLijst[b].teken(this.speler);
      }
      for (var i = 0; i < this.kogelLijst.length; i++) {
        this.kogelLijst[i].teken();
      }
      this.speler.teken();
    }
    if (this.toestand == 'einde') {
      this.tekenEindScherm();
    }
    if (this.toestand == 'gewonnen') {
      this.tekenWinScherm();
    }
  }
}

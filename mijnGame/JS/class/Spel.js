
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
    this.laasteKeerKnop = -1000;
    this.knopDelay = 200;
    this.spawnDelay = 1000;
    this.spawnDelayGroteZombie = 2000;
    this.waveBerichtStart = 0;
    this.waveBerichtTijd = 2500;
    this.highscore = 0;
    this.hoogstewave = 0;
    this.damageNormaleZombie = 20;
    this.damageGroteZombie = 30;
    this.damageEindBaas = 50;
    this.killScoreNormaleZombie = 100;
    this.killScoreGroteZombie = 250;
    this.killScoreEindBaas = 500;
    this.reloadStart = 0;
    this.reloadDelay = 2000;
    this.reloaden = false;
    this.laatsteSchot = -1000;
    this.pistol = new Pistol();
    this.ar = new AR();
    this.huidigWapen = this.pistol;
    this.wapenWinkel = new Wapenwinkel(this,this.speler);
    this.hitMarkTimer = 0;
    this.hitMarkX = 0;
    this.hitMarkY = 0;
  }

  nieuwSpel() {
    this.speler.damageTimer = 0;
    this.wave = 0;
    this.score = 0;
    this.toestand = 'homescreen';
    this.speler.x = 600;
    this.speler.y = 400;
    this.speler.health = this.speler.maxhealth;
    this.pistol = new Pistol();
    this.ar = new AR();
    this.pistol.maxAmmo = 12;
    this.huidigWapen = this.pistol;
    this.reloadStart = 0;
    this.reloaden = false;
    this.kogelLijst = [];
    this.zombieLijst = [];
    this.laasteKeerGespawned = -1000;
    this.laasteKeerGespawnedGroteZombie = -1000;
    this.laatsteSchot = -1000;
    this.nieuwWave();
    this.wapenWinkel.reset();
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
      this.zombieLijst.push(new Zombie(150,0.6,50,this.damageEindBaas,this.killScoreEindBaas,'eindBaas',this.speler));
    }
    this.waveBerichtStart = millis();
  }
  
  schiet() {
   if (this.huidigWapen.ammo > 0) {
    this.kogelLijst.push(new Kogel(this.speler.x,this.speler.y,mouseX,mouseY,this.huidigWapen));
    this.huidigWapen.ammo--;
    this.laatsteSchot = millis();
   }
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
          this.huidigWapen.herladen();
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
        if (this.currentTime - this.laatsteSchot > this.huidigWapen.schietDelay && this.huidigWapen.ammo > 0 && this.reloaden == false) {
          this.schiet();
        }
      }
      this.reloadUpdate();
      for (var i = 0; i < this.kogelLijst.length; i++) {
        this.kogelLijst[i].beweeg();
        if (dist(this.kogelLijst[i].x,this.kogelLijst[i].y,this.kogelLijst[i].beginx,this.kogelLijst[i].beginy) > this.huidigWapen.maxafstand) {
          this.kogelLijst.splice(i,1);
          break;
        }
        for (var j = 0; j < this.zombieLijst.length; j++) {
          if (this.kogelLijst[i].wordtGeraakt(this.zombieLijst[j])) {
            this.zombieLijst[j].health--;
            this.kogelLijst.splice(i,1);
            this.hitMarkTimer = 15;
            this.hitMarkX = this.zombieLijst[j].x;
            this.hitMarkY = this.zombieLijst[j].y;
            if (this.zombieLijst[j].health <= 0) {
              this.score += this.zombieLijst[j].killScore;
              this.zombieLijst.splice(j,1);
              this.aantalZombies --;
            }
            break;
          }
        }
      }
      this.speler.beweeg();
      this.reloadDelay = this.huidigWapen.reloadTijd;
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

    if (this.toestand == 'spelen')  {
      if (keyCode == 27){
        this.toestand = 'pauze';
      }
      if (keyCode == 82) {
        this.reload();
      }
      if (keyCode == 66) {
        this.toestand = 'winkel';
      }
      if (keyCode == 49) {
        this.huidigWapen = this.pistol;
      }
      if (keyCode == 50 && this.wapenWinkel.arGekocht == true) {
        this.huidigWapen = this.ar;
      }
    }

    // -> handige toetsen om te testen.
    // if (this.toestand == 'spelen') {
    //   if (key == 'v') {
    //     this.toestand = 'einde';
    //   }
    //   if (keyCode == 80) {
    //     this.wave = 5;
    //     this.score = 50000;
    //   }
    //   if (key == 'g') {
    //     this.toestand = 'gewonnen';
    //   }
    // }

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

  tekenKnop(x,y,breedte,hoogte,bochthoek,tekst,toestand,tekstkleur,tekstgrootte,knopkleur,nieuwSpel,updatehighscore) {
    push();
    if (mouseX > x && mouseX < x+breedte && mouseY > y && mouseY < y+hoogte) {
      fill(31, 50, 43);
      if (mouseIsPressed == true && this.currentTime - this.laasteKeerKnop > this.knopDelay) {
        if (nieuwSpel == true) {
          this.nieuwSpel();
        }
        if (updatehighscore == true) {
          this.updatehighscore();
        }
        this.toestand = toestand;
        this.laasteKeerKnop = millis();
      }
    }
    else {
      fill(knopkleur);
    }
    stroke(180,210,150);
    strokeWeight(1.5);
    rect(x, y, breedte, hoogte, bochthoek);

    noStroke();
    fill(tekstkleur);
    textSize(tekstgrootte);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    stroke(0,0,0);
    strokeWeight(2);
    text(tekst, x + breedte / 2, y + hoogte / 2);

    pop();
  }

  tekenHomeScreen() {
    imageMode(CORNER)
    image(homeScreenAchtergrond,0,0, width, height);
    this.tekenKnop(450, 440, 300, 75, 15,'SPELEN', 'spelen',color(255,255,255), 30,color(35, 75, 48),true);
    image(playIcon,470,458,40,40);
    this.tekenKnop(450, 535, 300, 65, 15,'HULPMENU', 'hulpmenu',color(255,255,255), 25,color(47, 75, 71));
    image(settingIcon,470,550,35,35);
    push();
    fill(25, 45, 42, 230);
    stroke(230, 229, 222);
    strokeWeight(3);
    rect(800, 420, 230, 200, 15);
    noStroke();
    if (this.highscore > 0) {
      this.tekenTekst(820, 55,'HIGHSCORE',color(230, 229, 222),22, LEFT);
      this.tekenTekst(820, 90,this.highscore,color(255, 215, 0),30, LEFT);
      this.tekenTekst(820, 145,'HOOGSTE WAVE',color(230, 229, 222),22, LEFT);
      this.tekenTekst(820, 180,this.hoogstewave,color(255, 215, 0),30, LEFT);
    } 
    else {
      this.tekenTekst(820, 55,'GEEN RECORD',color(255, 215, 0),22, LEFT);
      this.tekenTekst(820, 100,'Start een potje \nom een highscore \nte plaatsen!',color(230, 229, 222),18, LEFT);
    }
    pop();
  }

  tekenHulpMenu() {
    imageMode(CORNER);
    image(hulpMenuAchtergrond, 0, 0, width, height);
    push();
    fill(0, 0, 0, 200);
    stroke(180, 210, 150);
    strokeWeight(3);
    rect(150, 90, 900, 580, 15);
    image(hulpMenuAchtergrondTekst, 0, 0, width, height);
    fill(180,210,150);
    line(600, 250, 600, 580);
    pop();
    imageMode(CENTER);
    image(WASDicon, 230, 290, 90, 90);
    this.tekenTekst(285, -130, 'Bewegen', 'white', 23, LEFT);
    this.tekenTekst(285, -95, 'Verplaats de speler met WASD.', 'white', 16, LEFT);
    image(AimIcon, 230, 420, 65, 65);
    this.tekenTekst(285, 5, 'Richten', 'white', 23, LEFT);
    this.tekenTekst(285, 40, 'Beweeg je muis om te richten.', 'white', 16, LEFT);
    image(muisKlikIcon, 230, 542, 50, 75);
    this.tekenTekst(285, 130, 'Schieten', 'white', 23, LEFT);
    this.tekenTekst(285, 165, 'Klik links met je muis om te schieten.', 'white', 16, LEFT);
    image(reloadIcon, 670, 290, 65, 65);
    this.tekenTekst(725, -130, 'Herladen', 'white', 23, LEFT);
    this.tekenTekst(725, -95, 'Druk op R om te herladen.', 'white', 16, LEFT);
    image(storeIcon, 670, 420, 65, 65);
    this.tekenTekst(725, 5, 'Winkel', 'white', 23, LEFT);
    this.tekenTekst(725, 40, 'Druk op B om de winkel te openen.', 'white', 16, LEFT);
    image(pauseIcon, 670, 550, 65, 65);
    this.tekenTekst(725, 130, 'Pauzeren', 'white', 23, LEFT);
    this.tekenTekst(725, 165, 'Druk op ESC om te pauzeren.', 'white', 16, LEFT);
    this.tekenKnop(480, 630, 250, 65, 20,'TERUG', 'homescreen',color(255,255,255), 22,color(47, 75, 71));
    image(plaatjePijl,525,660,40,40);
  }

  tekenSpeelScherm() {
    imageMode(CORNER)
    image(mapAchtergrond, 0, 0, width, height);
      for (var b = 0;b<this.zombieLijst.length;b++) {
      this.zombieLijst[b].teken();
      }
      for (var i = 0; i < this.kogelLijst.length; i++) {
        this.kogelLijst[i].teken();
      }
    this.speler.teken(this.huidigWapen);
    this.tekenDammageEffect();
    this.tekenHitMark();
    image(crosshair,mouseX,mouseY,75,75);
    this.tekenAmmoCounter();
    this.tekenHealthBar();
    this.tekenScorebord();
    if (this.reloaden == false && this.huidigWapen.ammo == 0) {
      this.tekenReloadMelding();
    }
    if (this.currentTime - this.waveBerichtStart < this.waveBerichtTijd) {
        this.tekenWaveBericht();
    }
  }
  
  tekenDammageEffect() {
    if (this.speler.damageTimer > 0) {
      noStroke();
      fill(255, 0, 0, 120);
      rect(0, 0, 1200, 50);
      rect(0, 750, 1200, 50);
      rect(0, 50, 50, 700);
      rect(1150, 50, 50, 700);
      this.speler.damageTimer--;
    }
  }

  tekenHitMark() {
    if (this.hitMarkTimer > 0) {
        push();
        stroke(255,0,0);
        strokeWeight(3);
        line(this.hitMarkX - 12, this.hitMarkY - 12,this.hitMarkX - 4, this.hitMarkY - 4);
        line(this.hitMarkX + 12, this.hitMarkY - 12,this.hitMarkX + 4, this.hitMarkY - 4);
        line(this.hitMarkX - 12, this.hitMarkY + 12,this.hitMarkX - 4, this.hitMarkY + 4);
        line(this.hitMarkX + 12, this.hitMarkY + 12,this.hitMarkX + 4, this.hitMarkY + 4);
        pop();
        this.hitMarkTimer--;
    }
  }

  tekenReloadMelding() {
    push();
    fill(15, 20, 18, 220);
    stroke(180, 210, 150);
    strokeWeight(3);
    rect(450, 40, 300, 100, 15);
    pop();
    this.tekenTekst(0, -330, 'MAGAZIJN LEEG!', color(255, 190, 80), 25, CENTER);
    this.tekenTekst(0, -295, 'Druk op R om te herladen', color(255), 20, CENTER);
  }

  tekenAmmoCounter() {
    push();
    if (this.wapenWinkel.arGekocht == true) {
      translate(0, -20);
    }
    fill(0,0,0,200);
    stroke("Yellow");
    strokeWeight(3);
    quad(950,775,1000,650,1175,650,1150,775);
    if (this.huidigWapen == this.pistol) {
      image(pistolPlaatje,1075,700,150,150);
    }
    if (this.huidigWapen == this.ar) {
      image(arPlaatje,1075,700,180,200);
    }
    quad(1010,650,1030,600,1170,600,1160,650);
    if (this.wapenWinkel.arGekocht == true) {
      quad(960,775,950,800,1135,800,1140,775);
    }
    strokeWeight(1);
    if (this.reloaden == true) {
      noStroke();
      this.tekenTekst(495,226,'reloaden','white',25,CENTER);
    }
    else {
      this.tekenTekst(452,226,this.huidigWapen.ammo,'white',28,CENTER);
      if (this.huidigWapen == this.pistol) {
        image(pistolAmmoPlaatje,1125,620,15,60);
        image(pistolAmmoPlaatje,1140,620,15,60);
      }
      if (this.huidigWapen == this.ar) {
        image(arAmmoPlaatje,1120,625,10,40);
        image(arAmmoPlaatje,1130,625,10,40);
        image(arAmmoPlaatje,1140,625,10,40);
      }
      noStroke();
      this.tekenTekst(482,226, '  / ' + this.huidigWapen.maxAmmo,'lightgrey',22,CENTER);
      fill(255, 255, 0);
      rect(975,755,(160/this.huidigWapen.maxAmmo*this.huidigWapen.ammo),12);
    }
    noStroke();
    fill(255, 255, 0,100);
    rect(975,755,160,12);
    if (this.wapenWinkel.arGekocht == true) {
      if (this.huidigWapen == this.ar) {
        this.tekenTekst(448, 389,'Druk op 1 voor Pistol','white',16,CENTER);
      }
      if (this.huidigWapen == this.pistol) {
        this.tekenTekst(448, 389,'Druk op 2 voor AR','white',16,CENTER);
      }
    }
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

  tekenVerlorenScherm() {
    imageMode(CORNER);
    image(verlorenSchermAchtergrond, 0, 0, width, height);

    push();
    fill(0, 0, 0, 190);
    stroke(180, 180, 180);
    strokeWeight(3);
    rect(330, 280, 540, 230, 15);
    pop();
    this.tekenTekst(380, -70,'JE OVERLEEFDE HET NIET','red', 30, LEFT);
    this.tekenTekst(380, -5,'Eindscore: ' + this.score,'white', 25, LEFT);
    this.tekenTekst(380, 45,'Bereikte wave: ' + this.wave,'white', 23, LEFT);
    this.tekenKnop(350, 570, 240, 70, 15,'OPNIEUW', 'spelen',color(255,255,255), 23,color(130, 35, 35),true);
    this.tekenKnop(610, 570, 240, 70, 15,'HOOFDMENU', 'homescreen',color(255,255,255), 23,color(47, 75, 71));
    this.updatehighscore();
  }

  tekenWinScherm() {
    imageMode(CORNER)
    image(winSchermAchtergrond, 0, 0, width, height);
    push();
    fill(0, 0, 0, 180);
    stroke(255, 210, 70);
    strokeWeight(3);
    rect(350, 260, 500, 250, 15);
    pop();
    this.tekenTekst(380, -60,'GEFELICITEERD!','yellow', 32, LEFT);
    this.tekenTekst(380, -5,'Eindscore: ' + this.score,'white', 25, LEFT);
    this.tekenTekst(380, 45,'Alle 10 waves overleefd!','white', 23, LEFT);
    this.tekenKnop(350, 570, 240, 70, 15,'OPNIEUW', 'spelen',color(255,255,255), 23,color(47, 110, 55),true);
    this.tekenKnop(610, 570, 240, 70, 15,'HOOFDMENU', 'homescreen',color(255,255,255), 23,color(47, 75, 71));
    image(winSchermAchtergrondTekst,0,0,width,height);
    this.updatehighscore();
  }

  tekenWinkelScherm() {
    push();
    this.tekenSpeelScherm();
    this.wapenWinkel.teken();
    this.tekenKnop(475,700,250,65, 15,'VERDER SPELEN','spelen',color(255,255,255),20,color(47, 100, 65));
    pop();
  }

  tekenPauzeScherm() {
    push();
    this.tekenSpeelScherm();
    fill(0,0,0,60);
    rect(0,0,1200,800);
    fill(25, 35, 32, 240);
    stroke(180, 210, 150);
    strokeWeight(3);
    rect(350, 200, 500, 400, 20);
    pop();
    this.tekenTekst(0,-110, 'GEPAUZEERD', 'white', 42,CENTER);
    this.tekenTekst(0,-50, 'Het spel staat stil.', 'white', 20,CENTER);
    this.tekenKnop(475,390,250,65, 15,'VERDER SPELEN','spelen',color(255,255,255),20,color(47, 100, 65));
    this.tekenKnop(475,480,250,65, 15,'HOOFDMENU','homescreen',color(255,255,255),20,color(47, 75, 71),false,true);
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
    if (this.toestand == 'pauze') {
      this.tekenPauzeScherm();
    }
    if (this.toestand == 'winkel') {
      this.tekenWinkelScherm();
    }
    if (this.toestand == 'einde') {
      this.tekenVerlorenScherm();
    }
    if (this.toestand == 'gewonnen') {
      this.tekenWinScherm();
    }
  }
}

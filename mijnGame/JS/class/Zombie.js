class Zombie {
    constructor(grootte,snelheid,health,damageZombie,killScore) {
        this.x = random(50,1150);
        this.y = random(50,750);
        this.snelheid = snelheid;
        this.geraakt = false;
        this.currentTime = null;
        this.laasteKeerDamage = -1000;
        this.damageDelay = 1000;
        this.damageZombie = damageZombie;
        this.grootte = grootte;
        this.health = health;
        this.killScore = killScore;
    }

    teken(speler) {
      imageMode(CENTER);
      if (this.x <= speler.x) {
        image(zombiePlaatje,this.x,this.y,this.grootte,this.grootte)
      }
      if (this.x > speler.x) {
        image(zombiePlaatje2,this.x,this.y,this.grootte,this.grootte)
      }
    }

    beweeg(speler) {
        var dx = speler.x - this.x;
        var dy = speler.y - this.y;

        var afstand = Math.sqrt(dx * dx + dy * dy);

        if (afstand > 0) {
            this.x += (dx / afstand) * this.snelheid;
            this.y += (dy / afstand) * this.snelheid;
        }
    }

    wordtGeraakt(speler) {
      this.currentTime = millis();
      
      if (dist(this.x,this.y,speler.x,speler.y)<(this.grootte/2)) {
        this.geraakt = true;
      }
      else {
        this.geraakt = false;
      }

      if (this.geraakt == true) {
        if (this.currentTime - this.laasteKeerDamage > this.damageDelay) {
        speler.health -= this.damageZombie;
        this.laasteKeerDamage = millis();
        }
      }
    }
}
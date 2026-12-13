class Zombie {
    constructor(grootte,snelheid,health,damageZombie,killScore,typeZombie,speler) {
        this.x = random(50,1150);
        this.y = random(50,750);

        while (dist(this.x, this.y,speler.x,speler.y) < 200) {
        this.x = random(50, 1150);
        this.y = random(50, 750);
        }

        this.snelheid = snelheid;
        this.geraakt = false;
        this.currentTime = null;
        this.laasteKeerDamage = -1000;
        this.damageDelay = 1000;
        this.damageZombie = damageZombie;
        this.grootte = grootte;
        this.health = health;
        this.killScore = killScore
        this.typeZombie = typeZombie;
        this.speler = speler;
    }

    teken() {
      imageMode(CENTER);
      
      if (this.typeZombie == 'klein') {
        if (this.x <= this.speler.x) {
        image(normaleZombiePlaatje,this.x,this.y,this.grootte,this.grootte)
        }
        else {
          image(normaleZombiePlaatje2,this.x,this.y,this.grootte,this.grootte)
        }
      }

      if (this.typeZombie == 'groot') {
        if (this.x <= this.speler.x) {
        image(groteZombiePlaatje,this.x,this.y,this.grootte,this.grootte)
        }
        else {
          image(groteZombiePlaatje2,this.x,this.y,this.grootte,this.grootte)
        }
      }

      if (this.typeZombie == 'eindBaas') {
        if (this.x <= this.speler.x) {
        image(eindBaasZombiePlaatje,this.x,this.y,this.grootte,this.grootte)
        }
        else {
          image(eindBaasZombiePlaatje2,this.x,this.y,this.grootte,this.grootte)
        }
      }

    }

    beweeg() {
        var dx = this.speler.x - this.x;
        var dy = this.speler.y - this.y;

        var afstand = Math.sqrt(dx * dx + dy * dy);

        if (afstand > 0) {
            this.x += (dx / afstand) * this.snelheid;
            this.y += (dy / afstand) * this.snelheid;
        }
    }

    wordtGeraakt() {
      this.currentTime = millis();
      
      if (dist(this.x,this.y,this.speler.x,this.speler.y)<(this.grootte/2)) {
        this.geraakt = true;
      }
      else {
        this.geraakt = false;
      }

      if (this.geraakt == true) {
        if (this.currentTime - this.laasteKeerDamage > this.damageDelay) {
        this.speler.health -= this.damageZombie;
        this.speler.damageTimer = 60;
        this.laasteKeerDamage = millis();
        }
      }
    }
}
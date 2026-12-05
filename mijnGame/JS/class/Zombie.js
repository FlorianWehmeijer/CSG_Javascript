class Zombie {
    constructor(grootte,snelheid,health,damageZombie,killScore,typeZombie) {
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
        this.killScore = killScore
        this.typeZombie = typeZombie;
    }

    teken(speler) {
      imageMode(CENTER);
      
      if (this.typeZombie == 'klein') {
        if (this.x <= speler.x) {
        image(normaleZombiePlaatje,this.x,this.y,this.grootte,this.grootte)
        }
        else {
          image(normaleZombiePlaatje2,this.x,this.y,this.grootte,this.grootte)
        }
      }

      if (this.typeZombie == 'groot') {
        if (this.x <= speler.x) {
        image(groteZombiePlaatje,this.x,this.y,this.grootte,this.grootte)
        }
        else {
          image(groteZombiePlaatje2,this.x,this.y,this.grootte,this.grootte)
        }
      }

      if (this.typeZombie == 'eindBaas') {
        if (this.x <= speler.x) {
        image(eindBaasZombiePlaatje,this.x,this.y,this.grootte,this.grootte)
        }
        else {
          image(eindBaasZombiePlaatje2,this.x,this.y,this.grootte,this.grootte)
        }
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
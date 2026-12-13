
class Speler {
  
    constructor() {
    this.x = 600;
    this.y = 400;
    // this.animatie = [];
    // this.frameNummer =  3;
    this.stapGrootte = 3;
    this.health = 100;
    this.maxhealth = 100;
    this.damageTimer = 0;
  }
  
  beweeg() {
    var dx = 0;
    var dy = 0;

    if (keyIsDown(65)) {
        dx = -1;
    }

    if (keyIsDown(68)) {
        dx = 1;
    }

    if (keyIsDown(87)) {
        dy = -1;
    }

    if (keyIsDown(83)) {
        dy = 1;
    }

    var afstand = Math.sqrt(dx * dx + dy * dy);

    if (afstand > 0) {
        this.x += (dx / afstand) * this.stapGrootte;
        this.y += (dy / afstand) * this.stapGrootte;
    }

    this.x = constrain(this.x, 25, canvas.width - 25);
    this.y = constrain(this.y, 25, canvas.height - 25);
  }
  
  teken(huidigWapen) {
    push();
    translate(this.x, this.y);

    var dx = mouseX - this.x;
    var dy = mouseY - this.y;
    var hoek = atan2(dy,dx);
    rotate(hoek);

    imageMode(CENTER);
    if(huidigWapen instanceof AR) {
        image(spelerPlaatje2, 0, 0, 80, 65);
    }
    if(huidigWapen instanceof Pistol) {
        image(spelerPlaatje, 0, 0, 70, 70);
    }
    pop();
  }

}

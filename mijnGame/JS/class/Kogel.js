class Kogel {
    constructor(x,y,muisX,muisY,huidigWapen) {
        this.x = x;
        this.y = y;
        this.beginx = x;
        this.beginy = y;
        this.snelheid = 5;
        this.huidigWapen = huidigWapen;

        this.dx = muisX - x;
        this.dy = muisY - y;
        this.afstand = Math.sqrt(this.dx*this.dx+this.dy*this.dy);

        this.richtingX = this.dx/this.afstand;
        this.richtingY = this.dy/this.afstand;
    }

    beweeg() {
        this.x += this.richtingX*this.snelheid
        this.y += this.richtingY*this.snelheid
    }

teken() {
    push();
    translate(this.x, this.y);

    var hoek = atan2(this.richtingY, this.richtingX);
    rotate(hoek);
    rotate(0.5*PI);
    imageMode(CENTER);
    // if (this.huidigWapen == spel.Pistol) {
    //     image(pistolAmmoPlaatje, 0, 0, 10, 32);
    // }
    // if (this.huidigWapen == spel.ar) {
    //     image(arAmmoPlaatje, 0, 0, 10, 32);
    // }
    // -> eerst had ik dit maar dit werkte niet. Toen aan de ingebouwde copilot van github gevraagd en die zei dat ik instanceof moest gebruiken.
    if (this.huidigWapen instanceof Pistol) {
        image(pistolAmmoPlaatje, 0, 0, 10, 32);
    }
    if (this.huidigWapen instanceof AR) {
        image(arAmmoPlaatje, 0, 0, 10, 32);
    }
    pop();
}

    wordtGeraakt(zombie) {
        if (dist(this.x, this.y, zombie.x, zombie.y) < (zombie.grootte/2)) {
            return true;
        }
        else {
            return false;
        }
    }
}
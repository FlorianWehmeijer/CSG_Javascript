class Kogel {
    constructor(x,y,muisX,muisY) {
        this.x = x;
        this.y = y;
        this.snelheid = 5;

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
    fill('black');
    circle(this.x, this.y, 25);
    }

    wordtGeraakt(zombie) {
        if (dist(this.x, this.y, zombie.x, zombie.y) < 50) {
            return true;
        }
        else {
            return false;
        }
    }
}
class Wapenwinkel {
    constructor(spel,speler) {
        this.spel = spel;
        this.speler = speler;
        this.arGekocht = false;
        this.healthGekocht = false;
        this.pistolUpgradeGekocht = false;
        this.pistolPrijs = 7500;
        this.arPrijs = 15000;
        this.healthPrijs = 5000;
    }

    reset() {
        this.arGekocht = false;
        this.healthGekocht = false;
        this.pistolUpgradeGekocht = false;
    }


    tekenTekst(x, y, tekst, kleur, grootte) {
        push();
        fill(kleur);
        noStroke();
        textSize(grootte);
        textStyle(BOLD);
        textAlign(LEFT, CENTER);
        text(tekst, x, y);
        pop();
    }

    tekenKoopKnop(x,y,breedte,hoogte,bochthoek,tekst,tekstkleur,tekstgrootte,knopkleur,item) {
         push();
        if (mouseX > x && mouseX < x+breedte && mouseY > y && mouseY < y+hoogte) {
            fill(31, 50, 43);
            if (mouseIsPressed == true && this.spel.currentTime - this.spel.laasteKeerKnop > this.spel.knopDelay) {
                if(item == 'pistolAmmo' && this.spel.score >= this.pistolPrijs) {
                    this.pistolUpgradeGekocht = true;
                    this.spel.pistol.maxAmmo = 18;
                    this.spel.score -= this.pistolPrijs;
                }
                if(item == 'ar' && this.spel.score >= this.arPrijs) {
                    this.arGekocht = true;
                    this.spel.score -= this.arPrijs;
                }
                if(item == 'health' && this.spel.score >= this.healthPrijs) {
                    this.healthGekocht = true;
                    if (this.speler.health + 20 > this.speler.maxhealth) {
                        this.speler.health = this.speler.maxhealth;
                    }
                    else {
                        this.speler.health += 20;
                    }

                    this.spel.score -= this.healthPrijs;
                }
                this.spel.laasteKeerKnop = millis();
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
        text(tekst, x + breedte / 2, y + hoogte / 2);
        pop();
    }

    tekenAmmoUpgrade() {
        push();
        fill(38, 55, 48);
        stroke(130, 160, 125);
        strokeWeight(2);
        rect(285, 205, 630, 120, 12);
        this.tekenTekst(385, 245, 'Pistool Upgrade', 'white', 25);
        this.tekenTekst(385, 275, '▸ +6 Ammo', 'lightgrey', 18);
        image(pistolPlaatje,335,260,70,70);
        pop();
        if (this.pistolUpgradeGekocht == false && this.spel.score >= this.pistolPrijs) {
            this.tekenKoopKnop(650, 237.5, 250, 55, 15,'Koop voor '+this.pistolPrijs+' punten', 'white', 15, color(47, 75, 71),'pistolAmmo');
        }
        else { 
            fill(25, 40, 36);
            stroke(180,210,150);
            strokeWeight(1.5);
            rect(650, 237.5, 250, 55,15);
            if (this.pistolUpgradeGekocht == true) {
                this.tekenTekst(670,265,'Je hebt de upgrade al gekocht','white',15);
            }
            else {
                this.tekenTekst(710,265,'🔒︎ '+this.pistolPrijs + ' punten' ,'white',18);
            }
        }
    }

    tekenARKopen() {
        push();
        fill(38, 55, 48);
        stroke(130, 160, 125);
        strokeWeight(2);
        rect(285, 365, 630, 120, 12);
        this.tekenTekst(385, 400, 'Assault Rifle', 'white', 25);
        this.tekenTekst(385, 440, '▸ Sneller schieten \n▸ 30 Ammo', 'lightgrey', 18);
        image(arPlaatje, 335, 425, 80, 80);
        pop();
        if (this.arGekocht == false && this.spel.wave >= 5 && this.spel.score >= this.arPrijs) {
            this.tekenKoopKnop(650, 397.5, 250, 55, 15,'Koop voor '+this.arPrijs+' punten', 'white', 15, color(47, 75, 71),'ar');
        }
        else {
            fill(25, 40, 36);
            stroke(180,210,150);
            strokeWeight(1.5);
            rect(650, 397.5, 250, 55,15);
            if (this.arGekocht == true) {
                this.tekenTekst(670,425,'Je hebt het wapen al gekocht','white',15);
            }
            else {
                if (this.spel.score < this.arPrijs && this.spel.wave < 5) {
                    this.tekenTekst(725,425,'🔒︎ Wave 5','white',18);
                }
                else {
                    if (this.spel.wave < 5) {
                    this.tekenTekst(725,425,'🔒︎ Wave 5','white',18);  
                    }
                    if (this.spel.score < this.arPrijs) {
                    this.tekenTekst(710,425,'🔒︎ '+this.arPrijs + ' punten','white',18);
                    }
                }
            }
        }
    }

    tekenHealthUpgrade () {
        push();
        fill(38, 55, 48);
        stroke(130, 160, 125);
        strokeWeight(2);
        rect(285, 525, 630, 120, 12);
        this.tekenTekst(385, 565, 'Health', 'white', 25);
        this.tekenTekst(385, 595, '▸ Herstel 20 health', 'lightgrey', 18);
        image(hartIcoon, 335, 585, 60, 60);
        pop();
        if (this.spel.score >= this.healthPrijs && this.speler.health < this.speler.maxhealth) {
            this.tekenKoopKnop(650,557.5,250,55,15,'Koop voor '+this.healthPrijs+' punten','white',15,color(47, 75, 71),'health')
        }
        else {
            fill(25, 40, 36);
            stroke(180,210,150);
            strokeWeight(1.5);
            rect(650, 557.5, 250, 55,15);
            if (this.speler.health == this.speler.maxhealth) {
                this.tekenTekst(660,585,'Je hebt al volledige gezondheid!','white',15);
            }
            else {
                this.tekenTekst(710,585,'🔒︎ '+this.healthPrijs + ' punten' ,'white',18);   
            }
        }
    }

    teken() {
        push();
        fill(0, 0, 0, 200);
        noStroke();
        rect(0, 0, width, height);
        fill(25, 40, 36);
        stroke(220, 190, 80);
        strokeWeight(4);
        rect(230, 70, 740, 660, 20);
        this.tekenTekst(290, 115,'WAPENWINKEL','yellow',38);
        this.tekenTekst(290, 160,'Jouw Score: ' + this.spel.score,'white',22);
        this.tekenAmmoUpgrade();
        this.tekenARKopen();
        this.tekenHealthUpgrade();
        pop();
    }
}
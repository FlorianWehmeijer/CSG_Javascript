class Pistol {
    constructor() {
        this.maxAmmo = 12;
        this.ammo = 12;
        this.schietDelay = 500;
        this.damage = 1;
        this.maxafstand = 300;
    }

    herladen() {
        this.ammo = this.maxAmmo;
    }

    upgradeAmmo() {
        this.maxAmmo += 5;
        this.ammo += 5;
    }
}
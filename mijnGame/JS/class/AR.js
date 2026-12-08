class AR {
    constructor() {
        this.maxAmmo = 30;
        this.ammo = 30;
        this.schietDelay = 200;
        this.damage = 1;
        this.gekocht = false;
        this.maxafstand = 500;
    }

    herladen() {
        this.ammo = this.maxAmmo;
    }
}
class AR {
    constructor() {
        this.maxAmmo = 30;
        this.ammo = 30;
        this.schietDelay = 250;
        this.damage = 1;
        this.maxafstand = 500;
        this.reloadTijd = 3500;
    }

    herladen() {
        this.ammo = this.maxAmmo;
    }
}
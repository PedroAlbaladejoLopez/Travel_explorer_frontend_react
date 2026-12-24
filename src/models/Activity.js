class Activity {
    constructor(name, image, description, duration, price) {
        this.name = name;
        this.image = image;
        this.description = description;
        this.duration = duration;
        this.price = price;
        this.isBorrado = false;
    }
    borrar() {
        this.isBorrado = true;
    }
}

export default Activity;
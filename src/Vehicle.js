export default class Vehicle extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, texture, frame) {
        super(scene, x, y, texture, frame);

        // Add the vehicle to the scene and physics world
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);

        // Vehicle properties
        this.speed = 0;
        this.maxSpeed = 250;
        this.acceleration = 10;
        this.drag = 5;
        this.rotationSpeed = 100;

        this.setCollideWorldBounds(true);

        // Initialize keyboard inputs
        this.cursors = this.scene.input.keyboard.createCursorKeys();
    }

    update() {
        // Acceleration and deceleration
        if (this.cursors.up.isDown) {
            this.speed = Math.min(this.maxSpeed, this.speed + this.acceleration);
        } else if (this.cursors.down.isDown) {
            this.speed = Math.max(-this.maxSpeed / 2, this.speed - this.acceleration);
        } else {
            // Apply drag
            if (this.speed > 0) {
                this.speed = Math.max(0, this.speed - this.drag);
            } else if (this.speed < 0) {
                this.speed = Math.min(0, this.speed + this.drag);
            }
        }

        // Steering
        if (this.speed !== 0) {
            if (this.cursors.left.isDown) {
                this.body.setAngularVelocity(-this.rotationSpeed);
            } else if (this.cursors.right.isDown) {
                this.body.setAngularVelocity(this.rotationSpeed);
            } else {
                this.body.setAngularVelocity(0);
            }
        } else {
            this.body.setAngularVelocity(0);
        }


        // Set velocity based on speed and angle
        this.scene.physics.velocityFromRotation(this.rotation, this.speed, this.body.velocity);
    }
}

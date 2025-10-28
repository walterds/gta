export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, texture, frame) {
        super(scene, x, y, texture, frame);

        // Add the player to the scene and physics world
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);

        // Player properties
        this.speed = 200;
        this.setCollideWorldBounds(true);

        // Initialize keyboard inputs
        this.cursors = this.scene.input.keyboard.createCursorKeys();
    }

    update() {
        this.body.setVelocity(0);

        // Horizontal movement
        if (this.cursors.left.isDown) {
            this.body.setVelocityX(-this.speed);
        } else if (this.cursors.right.isDown) {
            this.body.setVelocityX(this.speed);
        }

        // Vertical movement
        if (this.cursors.up.isDown) {
            this.body.setVelocityY(-this.speed);
        } else if (this.cursors.down.isDown) {
            this.body.setVelocityY(this.speed);
        }

        // Normalize speed for diagonal movement
        this.body.velocity.normalize().scale(this.speed);
    }
}

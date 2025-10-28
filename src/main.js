import Player from './Player.js';
import Vehicle from './Vehicle.js';

class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        this.player = null;
        this.vehicle = null;
        this.isInVehicle = false;
    }

    preload() {
        this.load.image('player', 'assets/player_stand.png');
        this.load.image('grass', 'assets/tiles/tile_02.png');
        this.load.image('road', 'assets/tiles/tile_12.png');
        this.load.image('building', 'assets/tiles/tile_340.png');
        this.load.image('tank', 'assets/tankBeige.png');
        this.load.image('barrel', 'assets/barrelBeige.png');
    }

    create() {
        this.cameras.main.setBackgroundColor('#3498db');

        // Create the tilemap
        const mapData = [
            ['grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass'],
            ['grass', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'grass'],
            ['grass', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'grass'],
            ['grass', 'road', 'road', 'building', 'building', 'building', 'building', 'road', 'road', 'grass'],
            ['grass', 'road', 'road', 'building', 'building', 'building', 'building', 'road', 'road', 'grass'],
            ['grass', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'grass'],
            ['grass', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'grass'],
            ['grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass'],
        ];

        const tileWidth = 64;
        const tileHeight = 64;

        for (let y = 0; y < mapData.length; y++) {
            const row = mapData[y];
            for (let x = 0; x < row.length; x++) {
                const tileKey = row[x];
                this.add.image(x * tileWidth, y * tileHeight, tileKey).setOrigin(0, 0);
            }
        }

        this.player = new Player(this, 200, 300, 'player');
        this.vehicle = new Vehicle(this, 400, 300, 'tank');
        const barrel = this.add.sprite(this.vehicle.x, this.vehicle.y, 'barrel');
        barrel.setOrigin(0.5, 1);
        this.vehicle.barrel = barrel;


        this.cameras.main.startFollow(this.player);

        this.enterVehicleKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    }

    update() {
        if (this.isInVehicle) {
            this.vehicle.update();
            this.vehicle.barrel.x = this.vehicle.x;
            this.vehicle.barrel.y = this.vehicle.y;
            this.vehicle.barrel.rotation = this.vehicle.rotation;

        } else {
            this.player.update();
        }

        if (Phaser.Input.Keyboard.JustDown(this.enterVehicleKey)) {
            if (!this.isInVehicle && Phaser.Math.Distance.Between(this.player.x, this.player.y, this.vehicle.x, this.vehicle.y) < 100) {
                this.enterVehicle();
            } else if (this.isInVehicle) {
                this.exitVehicle();
            }
        }
    }

    enterVehicle() {
        this.isInVehicle = true;
        this.player.setVisible(false);
        this.player.setActive(false);
        this.cameras.main.startFollow(this.vehicle);
    }

    exitVehicle() {
        this.isInVehicle = false;
        this.player.setPosition(this.vehicle.x + 50, this.vehicle.y + 50);
        this.player.setVisible(true);
        this.player.setActive(true);
        this.cameras.main.startFollow(this.player);
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: [GameScene],
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    }
};

const game = new Phaser.Game(config);

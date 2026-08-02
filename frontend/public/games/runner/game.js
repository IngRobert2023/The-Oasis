const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 400,
  parent: "game",
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 800 }
    }
  },
  scene: {
    preload,
    create,
    update
  }
}

let player
let cursors
let obstacles
let score = 0
let scoreText

const game = new Phaser.Game(config)

function preload() {
  this.load.image("player", "https://labs.phaser.io/assets/sprites/phaser-dude.png")
  this.load.image("obstacle", "https://labs.phaser.io/assets/sprites/block.png")
}

function create() {

  player = this.physics.add.sprite(100, 300, "player")
  player.setCollideWorldBounds(true)

  cursors = this.input.keyboard.createCursorKeys()

  obstacles = this.physics.add.group()

  this.time.addEvent({
    delay: 1500,
    callback: () => {
      const obs = obstacles.create(800, 320, "obstacle")
      obs.setVelocityX(-300)
      obs.body.allowGravity = false
    },
    loop: true
  })

  scoreText = this.add.text(10, 10, "Score: 0", {
    fontSize: "20px",
    fill: "#fff"
  })

  this.physics.add.collider(player, obstacles, () => {
    endGame()
  })
}

function update() {

  if (cursors.up.isDown && player.body.touching.down) {
    player.setVelocityY(-500)
  }

  score++
  scoreText.setText("Score: " + score)
}

function endGame() {
  alert("Game Over: " + score)
  location.reload()
}
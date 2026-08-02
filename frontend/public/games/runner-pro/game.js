// 🔌 SOCKET (opcional)
let socket = null

try {
  socket = io("http://localhost:4000")
} catch {
  console.log("Socket no disponible")
}

// 🧠 jugadores
let otherPlayers = {}
let otherPlayerSprites = {}

// ⚙️ CONFIG
const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 400,
  parent: "game",
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 1000 },
      debug: false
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
let ground
let score = 0
let scoreText

const game = new Phaser.Game(config)

// 📦 PRELOAD
function preload() {
  this.load.image("player", "https://labs.phaser.io/assets/sprites/phaser-dude.png")
  this.load.image("obstacle", "https://labs.phaser.io/assets/sprites/block.png")
}

// 🚀 CREATE
function create() {

  // 🟫 SUELO REAL
  ground = this.add.rectangle(400, 380, 800, 40, 0x222222)
  this.physics.add.existing(ground, true)

  // 🎮 PLAYER
  player = this.physics.add.sprite(100, 300, "player")
  player.setBounce(0.1)
  player.setCollideWorldBounds(true)

  // 🔥 COLISIÓN CON SUELO
  this.physics.add.collider(player, ground)

  // 🎮 CONTROLES
  cursors = this.input.keyboard.createCursorKeys()

  // 🧱 OBSTÁCULOS
  obstacles = this.physics.add.group()

  this.time.addEvent({
    delay: 1500,
    callback: () => {
      const obs = obstacles.create(800, 330, "obstacle")
      obs.setVelocityX(-300)
      obs.body.allowGravity = false
    },
    loop: true
  })

  // 💥 COLISIÓN
  this.physics.add.collider(player, obstacles, () => {
    endGame()
  })

  // 📊 SCORE
  scoreText = this.add.text(10, 10, "Score: 0", {
    fontSize: "20px",
    fill: "#fff"
  })

  // 🔥 SOCKET
  if (socket) {
    socket.on("currentPlayers", players => {
      otherPlayers = players
    })

    socket.on("updatePlayers", players => {
      otherPlayers = players
    })
  }
}

// 🔁 UPDATE
function update() {

  // 🚀 SALTO PRO
  if (
    (cursors.up.isDown || cursors.space.isDown) &&
    player.body.blocked.down
  ) {
    player.setVelocityY(-600)
  }

  // 📡 multiplayer
  if (socket) {
    socket.emit("move", {
      x: player.x,
      y: player.y
    })
  }

  updateOtherPlayers(this)

  // 📊 SCORE
  score++
  scoreText.setText("Score: " + score)
}

// 👥 MULTIPLAYER
function updateOtherPlayers(scene) {

  for (let id in otherPlayers) {

    if (socket && id === socket.id) continue

    const data = otherPlayers[id]

    if (!otherPlayerSprites[id]) {
      const sprite = scene.add.rectangle(data.x, data.y, 20, 20, 0xff0000)
      otherPlayerSprites[id] = sprite
    }

    otherPlayerSprites[id].x = data.x
    otherPlayerSprites[id].y = data.y
  }

  for (let id in otherPlayerSprites) {
    if (!otherPlayers[id]) {
      otherPlayerSprites[id].destroy()
      delete otherPlayerSprites[id]
    }
  }
}

// 💀 GAME OVER
function endGame() {
  alert("Game Over: " + score)
  location.reload()
}
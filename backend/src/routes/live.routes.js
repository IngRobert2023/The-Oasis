const router = require("express").Router()
const { AccessToken } = require("livekit-server-sdk")

router.post("/token", async (req, res) => {
  try {
    const { roomName, username } = req.body

    const at = new AccessToken(
      process.env.LIVEKIT_API_KEY,
      process.env.LIVEKIT_API_SECRET,
      {
        identity: username
      }
    )

    at.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true
    })

    const token = await at.toJwt()

    res.json({ token })

  } catch (err) {
    console.log(err)
    res.status(500).json({
      message: "Error generando token"
    })
  }
})

module.exports = router
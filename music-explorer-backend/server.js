import express from "express"
import fetch from "node-fetch"
import cors from "cors"

const app = express()
const PORT = process.env.PORT || 3000

// Allow cross-origin requests
app.use(cors())

// Proxy endpoint
app.get("/api/deezer/*", async (req, res) => {
  const endpoint = req.params[0]
  const query = new URLSearchParams(req.query).toString()

  try {
    const response = await fetch(`https://api.deezer.com/${endpoint}?${query}`)

    const data = await response.json()
    res.json(data)
  } catch (error) {
    console.error(error)

    res.status(500).json({
      error: "Failed to fetch from Deezer",
    })
  }
})

// Start server
app.listen(PORT, () => {
  console.log(`Backend proxy running on port ${PORT}`)
})

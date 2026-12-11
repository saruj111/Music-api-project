import express from "express"
import fetch from "node-fetch"
import cors from "cors"

const app = express()
const PORT = process.env.PORT || 3000

// allow cross-origin requests so the frontend can talk to the backend
app.use(cors())

// proxy endpoint to avoid CORS issues with Deezer directly
app.get("/api/deezer/*", async (req, res) => {
  // Extract path after /api/deezer/
  const endpoint = req.params[0]
  const query = new URLSearchParams(req.query).toString()

  try {
    // call the actual Deezer API
    const response = await fetch(`https://api.deezer.com/${endpoint}?${query}`)
    const data = await response.json()
    res.json(data)
  } catch (error) {
    // simple error handling
    res.status(500).json({ error: "Failed to fetch from Deezer" })
  }
})

// start the server
app.listen(PORT, () => {
  console.log(`Backend proxy running on http://localhost:${PORT}`)
})

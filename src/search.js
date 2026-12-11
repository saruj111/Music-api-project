const form = document.getElementById("search-form")
const input = document.getElementById("search-input")
const list = document.getElementById("results-list")
const status = document.getElementById("status-message")

// Your Render backend URL
const API_BASE = "https://music-api-project-d2hx.onrender.com"

form.addEventListener("submit", async (event) => {
  event.preventDefault()

  const query = input.value.trim()

  list.innerHTML = ""

  if (!query) {
    status.textContent = "Type an artist name first."
    return
  }

  status.textContent = "Searching..."

  try {
    const response = await fetch(
      `${API_BASE}/api/deezer/search/artist?q=${encodeURIComponent(query)}`,
    )

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = await response.json()

    const artists = data.data.map((artist) => ({
      id: artist.id,
      name: artist.name,
      image: artist.picture_medium,
    }))

    if (artists.length === 0) {
      status.textContent = "No artists found. Try a different name."
      return
    }

    status.textContent = ""

    artists.forEach((artist) => {
      const item = document.createElement("li")

      item.className = "result-card"

      const image = artist.image || "./placeholder.png"

      item.innerHTML = `
        <a href="./artist.html?id=${artist.id}">
          <img
            src="${image}"
            alt="${artist.name}"
          >
          <h2>${artist.name}</h2>
        </a>
      `

      list.appendChild(item)
    })
  } catch (error) {
    console.error(error)

    status.textContent = "Something went wrong. Please try again."
  }
})

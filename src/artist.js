const API_BASE = "https://music-api-project-d2hx.onrender.com"

// Get artist ID from URL
const params = new URLSearchParams(window.location.search)
const artistId = params.get("id")

// Get page elements
const header = document.getElementById("artist-header")
const status = document.getElementById("status-message")

const albumsContainer = document.createElement("div")
document.querySelector("main").appendChild(albumsContainer)

// Check for artist id
if (!artistId) {
  status.textContent = "No artist selected."
} else {
  loadArtistPage(artistId)
}

async function loadArtistPage(id) {
  status.textContent = "Loading artist..."

  try {
    // Artist details
    const resArtist = await fetch(`${API_BASE}/api/deezer/artist/${id}`)

    if (!resArtist.ok) {
      throw new Error(`Artist request failed: ${resArtist.status}`)
    }

    const artist = await resArtist.json()

    // Artist albums
    const resAlbums = await fetch(`${API_BASE}/api/deezer/artist/${id}/albums`)

    if (!resAlbums.ok) {
      throw new Error(`Albums request failed: ${resAlbums.status}`)
    }

    const albumsData = await resAlbums.json()
    const albums = albumsData.data || []

    status.textContent = ""

    const image =
      artist.picture_xl ||
      artist.picture_big ||
      artist.picture_medium ||
      "./placeholder.png"

    header.innerHTML = `
      <img
        src="${image}"
        alt="${artist.name}"
        class="artist-photo"
      >
      <h1>${artist.name}</h1>
    `

    albumsContainer.innerHTML = "<h2>Albums</h2>"

    const list = document.createElement("ul")

    list.id = "albums-list"

    albums.forEach((album) => {
      const item = document.createElement("li")

      item.innerHTML = `
        <img
          src="${album.cover_medium}"
          alt="${album.title}"
        >
        <p>${album.title}</p>
      `

      list.appendChild(item)
    })

    albumsContainer.appendChild(list)
  } catch (error) {
    console.error(error)

    status.textContent = "Could not load this artist."
  }
}

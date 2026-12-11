// get the id from the URL so we know which artist to load
const params = new URLSearchParams(window.location.search);
const artistId = params.get('id');
 
// grab the html elements we need to update
const header = document.getElementById('artist-header');
const status = document.getElementById('status-message');
const albumsContainer = document.createElement('div');
document.querySelector('main').appendChild(albumsContainer);
 
// check if we actually have an id
if (!artistId) {
  status.textContent = 'No artist selected.';
} else {
  loadArtistPage(artistId);
}
 
// function to fetch and display the artist info
async function loadArtistPage(id) {
  status.textContent = 'Loading artist…';
  try {
    // get artist info from our backend
    const resArtist = await fetch(`http://localhost:3000/api/deezer/artist/${id}`);
    const artist = await resArtist.json();
 
    // get their albums
    const resAlbums = await fetch(`http://localhost:3000/api/deezer/artist/${id}/albums`);
    const albumsData = await resAlbums.json();
    const albums = albumsData.data;
 
    status.textContent = '';
    
    // Render header with the artist's name and photo
    const image = artist.picture_xl ?? '/placeholder.png';
    header.innerHTML = `
      <img src="${image}" alt="${artist.name}" class="artist-photo" />
      <h1>${artist.name}</h1>
    `;
 
    // Show the albums in a list
    albumsContainer.innerHTML = '<h2>Top Albums</h2>';
    const list = document.createElement('ul');
    list.id = 'albums-list';
    albums.forEach(album => {
      const item = document.createElement('li');
      item.innerHTML = `
        <img src="${album.cover_medium}" alt="${album.title}" />
        <p>${album.title}</p>
      `;
      list.appendChild(item);
    });
    albumsContainer.appendChild(list);
 
  } catch (error) {
    // handle errors if something goes wrong
    console.log(error);
    status.textContent = 'Could not load this artist.';
  }
}

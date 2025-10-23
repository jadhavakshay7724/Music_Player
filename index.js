/************
 * Application state
 ************/

let currentlyPlaying = [
  /* {
        "id":"",
        "songName":,
        "albumName":,
        "src": ,
        "duration": "",
        "albumID",
        img
    } */
];

let queue = [
  /* {
        "id":"",
        "songName":,
        "albumName":,
        "src":,
        "duration":,
        img
    } */
];
let playlist = [
  /* {
        "id":"",
        "songName":,
        "albumName":,
        "src":,
        "duration":,
        img
    } */
];
try {
  // Try to parse the JSON stored in the "playlist" key of the localStorage object
  // and assign it to the "playlist" variable as an array.
  playlist = [...JSON.parse(window.localStorage.getItem("playlist"))];
} catch (error) {
  // If an error occurs during parsing or accessing the localStorage, catch the error.
  console.error(error);
  console.log("parsing json failed");
}

// Log the parsed "playlist" to the console.
console.log("playlist", JSON.parse(window.localStorage.getItem("playlist")));

// Call the "renderPlaylist" function, which likely renders the playlist on the webpage.
renderPlaylist();

let recentlyPlayed = [
  /* {
        "id":"",
        "songName":,
        "albumName":,
        "src":,
        "duration":,
        img
    } */
];

/************
 * Body click events
 ************/

// listen to click event on the songs queue visibility toggler button
// Select the <body> element
const body = document.querySelector("body");

// Select the element with class "songs-queue"
const songsQueue = document.querySelector(".songs-queue");

// Add a click event listener to the body
body.addEventListener("click", (event) => {
  // Check if the clicked element has an id of "audio-play" or "audio-pause"
  if (event.target.id === "audio-play" || event.target.id === "audio-pause") {
    // Toggle the "hide-audio-control" class on the element with id "audio-play"
    document
      .querySelector("#audio-play")
      .classList.toggle("hide-audio-control");

    // Toggle the "hide-audio-control" class on the element with id "audio-pause"
    document
      .querySelector("#audio-pause")
      .classList.toggle("hide-audio-control");

    // Get the value of the "data-action" attribute from the clicked element
    const action = event.target.dataset.action;

    // Log the value of the "data-action" attribute to the console
    console.log(action);

    // Select the audio element with id "audio-player"
    const audio = document.querySelector("#audio-player");

    // Check the value of the "action" variable
    if (action === "play") {
      // If the action is "play", play the audio
      audio.play();
    } else {
      // Otherwise, pause the audio
      audio.pause();
    }
  }

  // Log the clicked target element to the console
  console.log(event.target);

  // Check if the clicked element has a "data-songOptionToggle" attribute
  if (event.target.dataset.songOptionToggle !== undefined) {
    // Toggle the "open-options" class on the parent element of the clicked element
    const parent = event.target.parentNode;
    parent.querySelector(".song-card-options").classList.toggle("open-options");
  }

  // Check if the clicked element has a class of "song-card-option"
  if (event.target.classList.contains("song-card-option")) {
    // Remove the "open-options" class from the parent element
    event.target.parentNode.classList.remove("open-options");

    // Get the relevant data from the clicked song card element
    const songCard = event.target.parentNode.parentNode;
    const id = songCard.dataset.trackId;
    const songName = songCard.dataset.trackName;
    const albumName = songCard.dataset.albumName;
    const src = songCard.dataset.previewUrl;
    const img = songCard.querySelector("img").src;

    // Create a song object with the retrieved data
    const song = {
      id,
      songName,
      albumName,
      src,
      img,
      duration: "00 : 29",
    };

    // Check the value of the "data-value" attribute of the clicked element
    if (event.target.dataset.value === "addToPlaylist") {
      // If the value is "addToPlaylist", call the addToPlaylist function with the song object
      addToPlaylist(song);
    } else if (event.target.dataset.value === "addToQueue") {
      // If the value is "addToQueue", call the addToQueue function with the song object
      addToQueue(song);
    } else if (event.target.dataset.value === "playNow") {
      // If the value is "playNow", call the playNow function with the song object
      playNow(song);
    }
  }

  // Check if the clicked element has a class of "albumCard"
  if (event.target.classList.contains("albumCard")) {
    // Get the tracks link from the clicked element's dataset
    const url =
      event.target.dataset.tracksLink +
      "?apikey=NTQ0NDhiOWMtNmY1Yy00NTAyLWExMzktOTU3N2FmZmYxNmM1";

    // Select the container element to display the tracks
    const container = document.querySelector(".tracksDivContainer");

    // Clear the container by removing all child elements
    while (container.firstChild) {
      container.firstChild.remove();
    }

    // Show a loading spinner inside the container
    container.innerHTML = "<div class='load'></div>";

    // Fetch the tracks data from the specified URL
    fetch(url)
      .then((response) => response.json())
      .then((response) => {
        // Extract the tracks array from the response
        return response["tracks"];
      })
      .then((tracks) => {
        // Insert the tracks into the container
        insertTracksIntoContainer(tracks);
      });
  }

  // Check if the clicked element has a class of "artist-container"
  if (event.target.classList.contains("artist-container")) {
    // Check the value of the "data-artistCardOpen" attribute of the clicked element
    if (event.target.dataset.artistCardOpen === "true") {
      // If it's "true", set it to "false" and remove the artist details
      event.target.dataset.artistCardOpen = false;
      removeArtistDetails(event);
    } else {
      // If it's "false", set it to "true" and insert the artist details
      event.target.dataset.artistCardOpen = true;
      insertArtistDetails(event);
    }
  }

  // Check if the clicked element has a "data-link" attribute
  if (event.target.dataset.link) {
    // Get the value of the "data-link" attribute
    const elementLink = event.target.dataset.link;

    // Call the switchPage function with the elementLink
    switchPage(elementLink);
  }

  // Check if the clicked element has a class of "option-display"
  if (event.target.classList.contains("option-display")) {
    // Toggle the "open-drop-down" class on the form element
    const form = document.querySelector("form");
    form.classList.toggle("open-drop-down");
  }

  // Check if the clicked element has a class of "option"
  if (event.target.classList.contains("option")) {
    // Get the selected option value from the "data-value" attribute
    const selectedOption = event.target.dataset.value;

    // Select the parent dropdown element
    const dropdown = event.target.parentNode;

    // Update the displayed value with the selected option
    dropdown.querySelector(
      ".option-display"
    ).innerHTML = `${selectedOption}<i class="fa-solid fa-chevron-down"></i>`;

    // Update the "data-value" attribute of the form element
    const form = document.querySelector("form");
    form.dataset.value = selectedOption;

    // Remove the "open-drop-down" class from the form element
    form.classList.remove("open-drop-down");
  }
});

function switchPage(elementLink) {
  // Select all elements with a "data-link" attribute
  const links = document.querySelectorAll("[data-link]");

  // Select all elements with the class "div-page"
  const pages = document.querySelectorAll(".div-page");

  // Log the selected links and pages to the console
  console.log(...links);
  console.log(...pages);

  // Remove the "active" class from all links
  [...links].forEach((link) => {
    link.classList.remove("active");
  });

  // Select the clicked link based on the provided elementLink
  const clickedLink = document.querySelector(`[data-link="${elementLink}"]`);

  // Add the "active" class to the clicked link
  clickedLink.classList.add("active");

  // Add the "hide-page" class to all pages that don't have it
  [...pages].forEach((page) => {
    if (!page.classList.contains("hide-page")) {
      page.classList.add("hide-page");
    }
  });

  // Select the required page based on the elementLink
  const requiredPage = document.querySelector(`#${elementLink}`);

  // Remove the "hide-page" class from the required page to show it
  requiredPage.classList.remove("hide-page");
}

async function insertArtistDetails(event) {
  // Create a new div element for the artist details
  const artistDropDown = document.createElement("div");
  artistDropDown.classList.add("artist-drop-down");

  // Remove any existing artist drop-down
  const existingDropDown = document.querySelector(".artist-drop-down");
  if (existingDropDown) {
    existingDropDown.remove();
  }

  // Reset the "artistCardOpen" dataset property of other open artist cards
  const openArtistCards = document.querySelectorAll(
    '[data-artist-card-open="true"]'
  );
  [...openArtistCards].forEach(function (card) {
    if (event.target !== card) {
      card.dataset.artistCardOpen = "false";
    }
  });

  // TODO: Get artist name
  const name = event.target.dataset.artistName;

  // TODO: Get artist bio
  const bio =
    event.target.dataset.artistBio ||
    "Her discography spans multiple genres, and her songwriting—often inspired by her personal life—has received critical praise and wide media coverage. Born in West Reading, Pennsylvania, Swift moved to Nashville at age 14 to become a country artist.";

  // TODO: Get artist image URL
  const img = `https://api.napster.com/imageserver/v2/artists/${event.target.dataset.artistId}/images/230x153.jpg`;

  // Create elements for artist details
  const artistBio = document.createElement("div");
  artistBio.classList.add("artistBio");
  const artistTitle = document.createElement("h1");
  const artistImg = document.createElement("img");
  artistImg.classList.add("artistImg");
  artistImg.setAttribute("src", img);
  artistImg.addEventListener("error", function (e) {
    this.src =
      "https://media.istockphoto.com/id/1189316258/photo/he-has-some-amazing-musical-talents.jpg?b=1&s=170667a&w=0&k=20&c=mFttWNgvHzypo5OdfPS9weOzx0R4n8UXjjDIBTZUz4E=";
  });
  const bioDiv = document.createElement("p");
  bioDiv.textContent = bio;
  artistTitle.textContent = name;
  const genreDiv = document.createElement("div");
  genreDiv.classList.add("artist-genre");
  artistBio.append(artistTitle, artistImg, bioDiv, genreDiv);

  const artistTracks = document.createElement("div");
  artistTracks.classList.add("artistTracks");
  const artistAlbums = document.createElement("div");
  artistAlbums.classList.add("artistAlbums");
  const loading = document.createElement("div");
  loading.classList.add("load");
  const loadingClone = loading.cloneNode();
  const albumDivTitle = document.createElement("h1");
  const tracksDivTitle = document.createElement("h1");
  const albumDivContainer = document.createElement("div");
  albumDivContainer.classList.add("albumDivContainer");
  albumDivContainer.classList.add("custom-scroll");
  artistBio.classList.add("custom-scroll");
  const tracksDivContainer = document.createElement("div");
  tracksDivContainer.classList.add("tracksDivContainer");
  tracksDivContainer.classList.add("custom-scroll");
  albumDivTitle.textContent = "Albums";
  tracksDivTitle.textContent = "Tracks";
  tracksDivContainer.append(loading);
  albumDivContainer.append(loadingClone);
  artistAlbums.append(albumDivTitle, albumDivContainer);
  artistTracks.append(tracksDivTitle, tracksDivContainer);
  artistDropDown.append(artistBio, artistAlbums, artistTracks);

  // Determine the target position to insert the artist drop-down based on the dataset index
  if (event.target.dataset.index <= 2) {
    const target = document.querySelector('[data-index="2"].artist-container');
    target.insertAdjacentElement("afterend", artistDropDown);
  } else if (event.target.dataset.index <= 5) {
    const target = document.querySelector('[data-index="5"].artist-container');
    target.insertAdjacentElement("afterend", artistDropDown);
  } else if (event.target.dataset.index <= 8) {
    const target = document.querySelector('[data-index="8"].artist-container');
    target.insertAdjacentElement("afterend", artistDropDown);
  } else if (event.target.dataset.index <= 11) {
    const target = document.querySelector('[data-index="11"].artist-container');
    target.insertAdjacentElement("afterend", artistDropDown);
  } else if (event.target.dataset.index <= 14) {
    const target = document.querySelector('[data-index="14"].artist-container');
    target.insertAdjacentElement("afterend", artistDropDown);
  }

  // TODO: Get genre link and album link from dataset
  const genreLink = event.target.dataset.genre;
  const albumLink = event.target.dataset.albumLink;

  try {
    // Fetch genre and album data using Promise.allSettled
    const [genres, albums] = await Promise.allSettled([
      fetch(genreLink),
      fetch(albumLink),
    ])
      .then((results) => results.map((result) => result.value.json()))
      .then((results) => Promise.allSettled(results))
      .then((results) => results.map((result) => result.value));

    // TODO: Get artist genre
    const artistGenre = genres["genres"].map((genre) => genre.name).join(", ");

    // TODO: Get artist albums
    loadingClone.remove();
    albums["albums"].forEach((album, index) => {
      const HTMLelement = `
                <div data-index="${index}" data-album-id="${album.id}" data-tracks-link="${album["links"]["tracks"]["href"]}" class="albumCard">
                    <img src="https://api.napster.com/imageserver/v2/albums/${album.id}/images/500x500.jpg" />
                    <p class="album-name">${album.name}</p>
                </div>
            `;
      albumDivContainer.insertAdjacentHTML("beforeend", HTMLelement);
    });

    // Fetch the tracks of the first album and insert them into the container
    const firstAlbum = albums["albums"][0]["links"]["tracks"]["href"];
    fetch(
      firstAlbum + "?apikey=NTQ0NDhiOWMtNmY1Yy00NTAyLWExMzktOTU3N2FmZmYxNmM1"
    )
      .then((response) => response.json())
      .then((response) => response["tracks"])
      .then((tracks) => {
        insertTracksIntoContainer(tracks);
      });
  } catch (error) {
    return;
  }
}

function insertTracksIntoContainer(tracks) {
  // Get the tracks container
  const container = document.querySelector(".tracksDivContainer");

  // Remove any existing tracks from the container
  while (container.firstChild) {
    container.firstChild.remove();
  }

  // Insert each track into the container
  tracks.forEach((track) => {
    console.log(track);
    const trackHTML = `
            <div data-track-name="${track.name}" data-album-name="${track.albumName}" data-preview-url="${track.previewURL}" data-track-id="${track.id}" class="song-card" data-song-preview="previewURL">
                <img src="https://direct.rhapsody.com/imageserver/v2/albums/${track.albumId}/images/300x300.jpg" alt="">
                <i data-song-option-toggle="${track.id}" class="fa-solid fa-ellipsis"></i>
                <div data-track-id="${track.id}" class="song-card-options">
                    <p data-value="addToPlaylist" data-track-id="${track.id}" class="song-card-option">Add to playlist</p>
                    <p data-value="addToQueue" data-track-id="${track.id}" class="song-card-option">Add to queue</p>
                    <p data-value="playNow" data-track-id="${track.id}" class="song-card-option">Play now</p>
                </div>
                <div class="music-text custom-scroll">
                    <p class="primary-text">${track.name}</p>
                </div>
            </div>
        `;

    container.insertAdjacentHTML("beforeend", trackHTML);
  });
}

async function removeArtistDetails() {
  // Remove the existing artist details dropdown
  const existingDropDown = document.querySelector(".artist-drop-down");
  if (existingDropDown) {
    existingDropDown.remove();
  }
}

/************
 * HTML5 custom audio player
 ************/

/************
 * fetching top tracks, artists
 ************/

// Initialize variables to store top tracks, artists, and genres
let topTracks = [];
let topArtists = [];
let topGenre = [];

// Set options for the fetch request
let requestOptions = {
  method: "GET",
  redirect: "follow",
};

// Fetch the top tracks from the Napster API
fetch(
  "https://api.napster.com/v2.1/tracks/top?apikey=NTQ0NDhiOWMtNmY1Yy00NTAyLWExMzktOTU3N2FmZmYxNmM1",
  requestOptions
)
  .then((response) => response.json())
  .then((result) => {
    // Store the top tracks in the topTracks variable
    topTracks = result.tracks;

    // Select the topTracks-list container element
    const topTrackList = document.querySelector(".topTracks-list");

    // Remove the loading indicator if it exists
    if (topTrackList.querySelector(".load")) {
      topTrackList.querySelector(".load").remove();
    }

    // Insert each top track into the topTracks-list container
    topTracks.forEach((track) => {
      const trackHTML = `
                <div data-track-name="${track.name}" data-album-name="${track.albumName}" data-preview-url="${track.previewURL}" data-track-id="${track.id}" class="song-card" data-song-preview="previewURL">
                    <img src="https://direct.rhapsody.com/imageserver/v2/albums/${track.albumId}/images/300x300.jpg" alt="">
                    <i data-song-option-toggle="${track.id}" class="fa-solid fa-ellipsis"></i>
                    <div data-track-id="${track.id}" class="song-card-options">
                        <p data-value="addToPlaylist" data-track-id="${track.id}" class="song-card-option">Add to playlist</p>
                        <p data-value="addToQueue" data-track-id="${track.id}" class="song-card-option">Add to queue</p>
                        <p data-value="playNow" data-track-id="${track.id}" class="song-card-option">Play now</p>
                    </div>
                    <div class="music-text custom-scroll">
                        <p class="primary-text">${track.name}</p>
                    </div>
                </div>
            `;

      topTrackList.insertAdjacentHTML("beforeEnd", trackHTML);
    });
  })
  .catch((error) => console.log("error", error));
// console.log("is this code running");
// Fetch the top artists from the Napster API
fetch(
  "https://api.napster.com/v2.2/artists/top?apikey=YTkxZTRhNzAtODdlNy00ZjMzLTg0MWItOTc0NmZmNjU4Yzk4&range=life&limit=17",
  requestOptions
)
  .then((response) => response.json())
  .then((result) => {
    // Store the top artists in the topArtists variable
    topArtists = result.artists;
    console.log(topArtists);

    // Check if the topArtists array is empty
    if (topArtists.length === 0)
      throw Error("The artist endpoint is not working");

    let i = 0;
    const requiredArtist = [];

    // Iterate over the topArtists array
    while (i < topArtists.length) {
      try {
        const artist = topArtists[i];
        // Extract required properties from the artist object
        const {
          name,
          id,
          blurbs,
          links: {
            albums: { href: albums },
            genres: { href: genre },
          },
        } = artist;
        const img = `https://api.napster.com/imageserver/v2/artists/${id}/images/230x153.jpg`;
        i++;
        // Push the required artist details into the requiredArtist array
        requiredArtist.push({
          name,
          id,
          img,
          albums,
          genre,
          blurbs,
        });
        if (requiredArtist.length === 15) break;
      } catch (error) {
        i++;
      }
    }

    // Select the artistCardsContainer element
    const artistCardsContainer = document.querySelector(".topArtists-list");

    // Remove the loading indicator if it exists
    artistCardsContainer.querySelector(".load").remove();

    // Iterate over each required artist and insert them into the artistCardsContainer
    requiredArtist.forEach((artist, index) => {
      const blurb = artist.blurbs.join(" ");
      const element = `
                <div data-artist-name="${
                  artist.name
                }" data-artist-bio="${blurb.replace(
        /['"]/g,
        ""
      )}" data-genre="${
        artist.genre
      }?apikey=NTQ0NDhiOWMtNmY1Yy00NTAyLWExMzktOTU3N2FmZmYxNmM1" data-album-link="${
        artist.albums
      }?apikey=NTQ0NDhiOWMtNmY1Yy00NTAyLWExMzktOTU3N2FmZmYxNmM1" data-artist-id="${
        artist.id
      }" data-index="${index}" data-artist-card-open="false" class="artist-container">
                    <img class="artist-image" src="https://api.napster.com/imageserver/v2/artists/${
                      artist.id
                    }/images/230x153.jpg" onerror="this.src='https://media.istockphoto.com/id/1189316258/photo/he-has-some-amazing-musical-talents.jpg?b=1&s=170667a&w=0&k=20&c=mFttWNgvHzypo5OdfPS9weOzx0R4n8UXjjDIBTZUz4E='" alt="artist">
                    <div class="artist-name">${artist.name}</div>
                    <i class="fa-solid fa-angle-down"></i>
                </div>
            `;
      artistCardsContainer.insertAdjacentHTML("beforeend", element);
    });
  })
  .catch((error) => console.log(error));

// http://direct.rhapsody.com/imageserver/v2/albums/{{albumId}}/images/300x300.jpg

// Fetch the featured playlists from the Napster API
fetch(
  "https://api.napster.com/v2.2/playlists/featured?apikey=YTkxZTRhNzAtODdlNy00ZjMzLTg0MWItOTc0NmZmNjU4Yzk4&limit=3"
)
  .then((response) => response.json())
  .then((response) => response.playlists)
  .then((playlists) => {
    // Select the playlistList container element
    const playlistList = document.querySelector(".topPlaylist-list");

    // Remove any existing playlist items
    while (playlistList.firstChild) {
      playlistList.firstChild.remove();
    }

    // Iterate over each playlist
    playlists.forEach((playlist) => {
      console.log(playlist);

      // Create an HTML element for the playlist
      const HTMLelement = `
        <div class="playlist-item">
          <img src="https://api.napster.com/imageserver/v2/playlists/${playlist.id}/artists/images/1200x400.jpg?order=frequency&montage=2x2"
              alt="">
          <h1 class="playlist-name">${playlist.name}</h1>
          <div data-tracks-url="${playlist["links"]["tracks"]["href"]}" data-playlist-id="${playlist.id}" class="playlist-tracks custom-scroll">
            <div class="load"></div>
          </div>
        </div>
      `;

      // Insert the playlist HTML element into the playlistList container
      playlistList.insertAdjacentHTML("beforeend", HTMLelement);

      // Select the playlist item within the playlistList container
      const playlistItem = playlistList.querySelector(
        `[data-playlist-id="${playlist.id}"]`
      );

      // Fetch the tracks for the playlist
      fetch(
        playlistItem.dataset.tracksUrl +
          "?apikey=NTQ0NDhiOWMtNmY1Yy00NTAyLWExMzktOTU3N2FmZmYxNmM1&limit=8"
      )
        .then((response) => response.json())
        .then((response) => response.tracks)
        .then((tracks) => {
          // Select the container for the playlist tracks
          const container = document.querySelector(
            `[data-playlist-id="${playlist.id}"]`
          );

          // Attach the slider to the playlist tracks container
          attachSlider(container);

          // Remove the loading indicator if it exists
          if (container.querySelector(".load")) {
            container.querySelector(".load").remove();
          }

          // Iterate over each track and insert them into the container
          tracks.forEach((track) => {
            const trackHTML = `
              <div data-track-name="${track.name}" data-album-name="${track.albumName}" data-preview-url="${track.previewURL}" data-track-id="${track.id}"  class="song-card" data-song-preview="previewURL">
                <img src="https://direct.rhapsody.com/imageserver/v2/albums/${track.albumId}/images/300x300.jpg"
                    alt="">
                <i data-song-option-toggle="${track.id}" class="fa-solid fa-ellipsis"></i>
                <div data-track-id="${track.id}" class="song-card-options">
                    <p data-value="addToPlaylist" data-track-id="${track.id}" class="song-card-option">Add to playlist</p>
                    <p data-value="addToQueue" data-track-id="${track.id}" class="song-card-option">Add to queue</p>
                    <p data-value="playNow" data-track-id="${track.id}" class="song-card-option">Play now</p>
                </div>
                <div class="music-text custom-scroll">
                    <p class="primary-text">${track.name}</p>
                </div>
              </div>
            `;

            container.insertAdjacentHTML("beforeEnd", trackHTML);
          });
        });
    });
  });

attachSlider(document.querySelector(".topTracks-list"));

function attachSlider(element) {
  // Get the slider element
  const slider = element;
  let isDown = false;
  let startX;
  let scrollLeft;

  slider.addEventListener("mousedown", (e) => {
    // Start tracking mouse movement when mousedown event is triggered
    isDown = true;
    slider.classList.add("active");
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });
  slider.addEventListener("mouseleave", () => {
    // Stop tracking mouse movement when mouse leaves the slider element
    isDown = false;
    slider.classList.remove("active");
  });
  slider.addEventListener("mouseup", () => {
    // Stop tracking mouse movement when mouse button is released
    isDown = false;
    slider.classList.remove("active");
  });
  slider.addEventListener("mousemove", (e) => {
    // Update slider scroll position based on mouse movement
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 3; // scroll-fast
    slider.scrollLeft = scrollLeft - walk;
    // console.log(walk);
  });
}

// Set event listener for form submission
document.querySelector("form").onsubmit = async (e) => {
  e.preventDefault(); // Prevent default form submission behavior
  const searchQuery = e.target.querySelector('input[type="text"]').value.trim(); // Get search query from input field
  const container = searchSong(searchQuery, e.target.dataset.value); // Call searchSong function with search query and filter value
  switchPage("search-page"); // Switch page to "search-page"
  e.target.querySelector('input[type="text"]').value = ""; // Reset input field value
};

// Function to search for tracks
async function searchSong(query, filter) {
  try {
    // Make API request to search for tracks
    let response = await fetch(
      `https://api.napster.com/v2.2/search?apikey=YTkxZTRhNzAtODdlNy00ZjMzLTg0MWItOTc0NmZmNjU4Yzk4&query=${query}&type=track&per_type_limit=16`
    );
    response = await response.json(); // Parse response as JSON
    data = response.search.data.tracks; // Extract track data from response
    const container = document.querySelector(".search-results-container"); // Get container element for search results
    while (container.firstChild) {
      container.firstChild.remove(); // Clear existing content in container
    }
    attachSlider(container); // Attach slider functionality to the container
    data.forEach((track) => {
      // Generate HTML for each track and insert it into the container
      const trackHTML = `
            <div data-track-name="${track.name}" data-album-name="${track.albumName}" data-preview-url="${track.previewURL}" data-track-id="${track.id}"  class="song-card" data-song-preview="previewURL">
                <img src="https://direct.rhapsody.com/imageserver/v2/albums/${track.albumId}/images/300x300.jpg"
                    alt="">
                <i data-song-option-toggle="${track.id}" class="fa-solid fa-ellipsis"></i>
                <div data-track-id="${track.id}" class="song-card-options">
                    <p data-value="addToPlaylist" data-track-id="${track.id}" class="song-card-option">Add to playlist</p>
                    <p data-value="addToQueue" data-track-id="${track.id}" class="song-card-option">Add to queue</p>
                    <p data-value="playNow" data-track-id="${track.id}" class="song-card-option">Play now</p>
                </div>
                <div class="music-text custom-scroll">
                    <p class="primary-text">${track.name}</p>
                    
                </div>
            </div>
            `;
      container.insertAdjacentHTML("beforeEnd", trackHTML);
    });
  } catch (error) {
    console.error(error); // Log any errors that occur during the search
  }
}

const audio = document.querySelector("#audio-player");
const durationContainer = document.getElementById("audio-duration-start");
const endDurationContainer = document.getElementById("audio-duration-end");
const volumeSlider = document.getElementById("audio-volume-slider");
const seekBar = document.getElementById("audio-seekable-slider");

audio.addEventListener("timeupdate", UpdateTheTime, false); // Listen for the "timeupdate" event to update the displayed time of the audio
audio.addEventListener("durationchange", SetSeekBar, false); // Listen for the "durationchange" event to update the seek bar
audio.addEventListener("ended", (event) => {
  playNext();
}); // Listen for the "ended" event to perform an action when the audio playback ends

const calculateTime = (secs) => {
  const minutes = Math.floor(secs / 60);
  const seconds = Math.floor(secs % 60);
  const returnedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
  return `${minutes} : ${returnedSeconds}`;
}; // Function to calculate the time in minutes and seconds format

const displayDuration = () => {
  endDurationContainer.textContent = calculateTime(audio.duration);
}; // Function to display the duration of the audio

if (audio.readyState > 0) {
  displayDuration();
  try {
    SetSeekBar();
  } catch (error) {
    // console.log(erro);
  }
} else {
  audio.addEventListener("loadedmetadata", () => {
    displayDuration();
    SetSeekBar();
  });
} // Check if the audio's metadata has been loaded, and if not, listen for the "loadedmetadata" event to display the duration and update the seek bar

audio.addEventListener("loadedmetadata", (event) => {
//   console.log("started");
  document.querySelector("#audio-play").classList.remove("hide-audio-control");
  document.querySelector("#audio-pause").classList.add("hide-audio-control");
}); // Listen for the "loadedmetadata" event to perform actions when the audio starts playing

audio.addEventListener("ended", (event) => {
  document.querySelector("#audio-play").classList.remove("hide-audio-control");
  document.querySelector("#audio-pause").classList.add("hide-audio-control");
//   console.log("ended");
}); // Listen for the "ended" event to perform actions when the audio playback ends



volumeSlider.addEventListener("input", (e) => {
  const value = e.target.value;
  audio.volume = value / 100; // Set the audio volume based on the value of the volume slider
});

function ChangeTheTime() {
  audio.currentTime = seekBar.value; // Set the current time of the audio to the value of the seek bar
}

function SetSeekBar() {
  seekBar.min = 0; // Set the minimum value of the seek bar to 0
  seekBar.max = Math.ceil(audio.duration); // Set the maximum value of the seek bar to the duration of the audio (rounded up)
}

function UpdateTheTime() {
  var sec = audio.currentTime; // Get the current time of the audio
  var h = Math.floor(sec / 3600); // Calculate the hours
  sec = sec % 3600;
  var min = Math.floor(sec / 60); // Calculate the minutes
  sec = Math.floor(sec % 60); // Calculate the seconds
  if (sec.toString().length < 2) sec = "0" + sec; // Add leading zero if seconds is less than 10
  if (min.toString().length < 2) min = "0" + min; // Add leading zero if minutes is less than 10
  durationContainer.innerHTML = min + " : " + sec; // Update the duration container with the formatted time
  seekBar.min = Math.ceil(audio.startTime); // Set the minimum value of the seek bar to the start time of the audio
  seekBar.max = Math.ceil(audio.duration); // Set the maximum value of the seek bar to the duration of the audio
  seekBar.value = audio.currentTime; // Set the value of the seek bar to the current time of the audio
}

seekBar.addEventListener("change", (e) => {
  ChangeTheTime(e); // Call the ChangeTheTime function when the value of the seek bar changes
});

function addToPlaylist(song) {
  playlist.push(song); // Add the song to the playlist array
  window.localStorage.setItem("playlist", JSON.stringify(playlist)); // Store the playlist array in local storage
  renderPlaylist(); // Render the updated playlist
}

function addToQueue(song) {
  queue.push(song); // Add the song to the queue array
  renderQueue();
}
function playNow(song) {
  const poppedSong = currentlyPlaying.pop(); // Remove and retrieve the last song that was playing
  if (poppedSong != undefined) recentlyPlayed.push(poppedSong); // If a song was retrieved, add it to the recently played array
  currentlyPlaying.push(song); // Add the new song to the currently playing array
  renderQueue(); // Update the visual representation of the queue
  renderRecently(); // Update the visual representation of the recently played songs
  activateAudio(song); // Activate the audio player for the new song
}

function playNext() {
  if (queue.length > 0) {
    // Check if there are songs in the queue
    playNow(queue.pop()); // Call the playNow() function with the last song from the queue and play it
    console.log(queue); // Output the updated queue to the console
  }
}


function renderQueue() {
  // Check if there is a currently playing song
  if (currentlyPlaying.length > 0) {
    const song = currentlyPlaying[0]; // Get the first song in the currentlyPlaying array
    const id = generateUniqueId(); // Generate a unique ID for the song element
    const element = `
      <div class="queue-song-card" data-song-id=${song.id} data-id="${id}">
        <img src="${song.img}" />
        <div class="names">
          <p class="songName">${song.songName}</p>
          <p class="songName">${song.albumName}</p>
        </div>
        <p class="duration">${song.duration}</p>
        <i class="fa-solid fa-xmark"></i>
      </div>
    `;
    // Render the currently playing song element in the ".currently-playing-container" element
    document.querySelector(".currently-playing-container").innerHTML = element;
  }

  // Check if the queue is empty
  if (queue.length === 0) {
    const container = document.querySelector(".next-playing-container");
    // Remove all child elements from the ".next-playing-container" element
    while (container.firstChild) {
      container.firstChild.remove();
    }
  }

  // Check if the queue has songs
  if (queue.length > 0) {
    const container = document.querySelector(".next-playing-container");
    // Remove all child elements from the ".next-playing-container" element
    while (container.firstChild) {
      container.firstChild.remove();
    }

    // Iterate over each song in the queue
    queue.forEach((song) => {
      const id = generateUniqueId(); // Generate a unique ID for the song element
      const element = `
        <div class="queue-song-card" data-song-id=${song.id} data-id="${id}">
          <img src="${song.img}" />
          <div class="names">
            <p class="songName">${song.songName}</p>
            <p class="songName">${song.albumName}</p>
          </div>
          <p class="duration">${song.duration}</p>
          <i class="fa-solid fa-xmark"></i>
        </div>
      `;
      // Append each song element to the ".next-playing-container" element
      container.insertAdjacentHTML("beforeend", element);
    });
  }
}

// This function updates the music player with the details of the provided song
function activateAudio(song) {
  // Update the image source of the music player
  document.querySelector(".music-info img").src = song.img;
  // Update the track name text of the music player
  document.querySelector(".music-info .track-text").textContent = song.songName;
  // Update the album name text of the music player
  document.querySelector(".music-info .album-text").textContent = song.albumName;
  // Update the source of the audio player to play the provided song
  document.querySelector("#audio-player").src = song.src;
}

// This function generates a unique ID consisting of 9 digits
function generateUniqueId() {
  let i = "";
  for (let i = 0; i < 9; i++) {
    i += Math.floor(Math.random() * 9);
  }
  return i;
}


document.querySelector("#audio-next-song").addEventListener("click", (e) => {
  playNext();
});
// This event listener is triggered when the "Previous Song" button is clicked
document.querySelector("#audio-previous-song").addEventListener("click", (e) => {
  seekBar.value = 0; // Reset the seek bar value to 0
  document.querySelector("#audio-player").currentTime = 0; // Reset the audio player's current time to 0
});

document.querySelector("#audio-move-forward").addEventListener("click", (e) => {
  const audio = document.querySelector("#audio-player");
  audio.currentTime += 5; // Increase the audio player's current time by 5 seconds
});
document
  .querySelector("#audio-move-backward")
  .addEventListener("click", (e) => {
    const audio = document.querySelector("#audio-player");
    audio.currentTime -= 5; // Decrease the audio player's current time by 5 seconds
  });

// This function renders the recently played songs in the UI
function renderRecently() {
  // Check if there are any recently played songs
  if (recentlyPlayed.length === 0) return;

  const container = document.querySelector(".recentlyPlayed-container");

  // Remove all child elements from the container
  while (container.firstChild) {
    container.firstChild.remove();
  }

  // Iterate over each recently played track and create HTML elements for them
  recentlyPlayed.forEach((track) => {
    const trackHTML = `
      <div data-track-name="${track.songName}" data-album-name="${track.albumName}" data-preview-url="${track.src}" data-track-id="${track.id}" class="song-card" data-song-preview="previewURL">
        <img src="${track.img}" alt="">
        <i data-song-option-toggle="${track.id}" class="fa-solid fa-ellipsis"></i>
        <div data-track-id="${track.id}" class="song-card-options">
          <p data-value="addToPlaylist" data-track-id="${track.id}" class="song-card-option">Add to playlist</p>
          <p data-value="addToQueue" data-track-id="${track.id}" class="song-card-option">Add to queue</p>
          <p data-value="playNow" data-track-id="${track.id}" class="song-card-option">Play now</p>
        </div>
        <div class="music-text custom-scroll">
          <p class="primary-text">${track.songName}</p>
        </div>
      </div>
    `;

    // Insert the track HTML elements at the beginning of the container
    container.insertAdjacentHTML("afterbegin", trackHTML);
  });
}


function renderPlaylist() {
  // Check if the playlist is empty
  if (playlist.length === 0) return;

  const container = document.querySelector(".favorites-container");

  // Remove all child elements from the container
  while (container.firstChild) {
    container.firstChild.remove();
  }

  // Iterate over each track in the playlist and create HTML elements for them
  playlist.forEach((track) => {
    const trackHTML = `
      <div data-track-name="${track.songName}" data-album-name="${track.albumName}" data-preview-url="${track.src}" data-track-id="${track.id}" class="song-card" data-song-preview="previewURL">
        <img src="${track.img}" alt="">
        <i data-song-option-toggle="${track.id}" class="fa-solid fa-ellipsis"></i>
        <div data-track-id="${track.id}" class="song-card-options">
          <p data-value="addToPlaylist" data-track-id="${track.id}" class="song-card-option">Add to playlist</p>
          <p data-value="addToQueue" data-track-id="${track.id}" class="song-card-option">Add to queue</p>
          <p data-value="playNow" data-track-id="${track.id}" class="song-card-option">Play now</p>
        </div>
        <div class="music-text custom-scroll">
          <p class="primary-text">${track.songName}</p>
        </div>
      </div>
    `;

    // Insert the track HTML elements at the beginning of the container
    container.insertAdjacentHTML("afterbegin", trackHTML);
  });
}

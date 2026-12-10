// use the metmuseum API to fetch a list of artworks and display them in a gallery.
//rewrite code using info from https://metmuseum.github.io/ 

const  baseUrl = "https://api.artic.edu/api/v1/artworks";
const  fields = "id,title,artist_display,image_id";
const  image_url = "https://www.artic.edu/iiif/2/";


async function fetchArtworks() {
    const params = new URLSearchParams({
        limit: "100",
        fields
    });

    const response = await fetch(`${baseUrl}?${params}`);
    if (!response.ok) {
        throw new Error(`Request failed with status: ${response.status}`);
    }

    const result = await response.json();
    return result.data.filter(artwork => artwork.image_id);
}

function showRandomArtworks(artworks) {
    const gallery = document.querySelector("#gallery");
    if (!gallery) {
        throw new Error("Could not find the #gallery element.");
    }

    // Shuffle the results so each page load can show a different selection.
    for (let i = artworks.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [artworks[i], artworks[j]] = [artworks[j], artworks[i]];
    }

    gallery.replaceChildren();

    for (const artwork of artworks.slice(0, 6)) {
        const card = document.createElement("article");
        const image = document.createElement("img");
        const title = document.createElement("h2");
        const artist = document.createElement("p");

        image.src = `${imageUrl}${artwork.image_id}/full/843,/0/default.jpg`;
        image.alt = artwork.title || "Artwork";
        image.loading = "lazy";

        title.textContent = artwork.title || "Untitled";
        artist.textContent = artwork.artist_display || "Artist unknown";

        card.append(image, title, artist);
        gallery.append(card);
    }
}

async function loadGallery() {
    const gallery = document.querySelector("#gallery");
    gallery.textContent = "Loading artworks...";

    try {
        const artworks = await fetchArtworks();
        showRandomArtworks(artworks);
    } catch (error) {
        console.error("Could not load artworks:", error);
        gallery.textContent = "Sorry, artworks could not be loaded. Please try again.";
    }
}
loadGallery();
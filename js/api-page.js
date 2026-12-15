// use the metmuseum API to fetch a list of artworks and display them in a gallery.
//rewrite code using info from https://metmuseum.github.io/ 

const  baseUrl = "https://collectionapi.metmuseum.org/public/collection/v1/objects";

async function getRandomArtworks() {
    try {
        const url = baseUrl+`?departmentIds=17`;
        const response = await fetch(url);
        const data = await response.json();
        const objectIDs = data.objectIDs;   
        console.log(objectIDs);  
        const randomObject=objectIDs[Math.floor(Math.random() * objectIDs.length)]; 
       await getArtworkDetails(randomObject);
       console.log(randomObject);
    } catch (error) {
        console.error("Error fetching artworks:", error);
    }
}
async function getArtworkDetails(objectID) {
    try {
        const url = `${baseUrl}/${objectID}`;
        const response = await fetch(url);
        const data = await response.json();
        const objectImage = data.primaryImageSmall;
        const objectTitle = data.title;
        if (!objectImage) {
            console.log(`No image found for object ID: ${objectID}`);
            return randomObject; 
        }
        console.log(objectImage);
        let wideImg = document.querySelector(".wide");
        wideImg.innerHTML = `<img src="${objectImage}" alt="Artwork Image">`;
        let tallImg = document.querySelector(".tall");
        tallImg.innerHTML = `<img src="${objectImage}" alt="${objectTitle}">`;
    } catch (error) {
        console.error("Error fetching artwork details:", error);
    }
}
getRandomArtworks();

getArtworkDetails();
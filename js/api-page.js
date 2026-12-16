// use the metmuseum API to fetch a list of artworks and display them in a gallery.
//rewrite code using info from https://metmuseum.github.io/ 

const  baseUrl = "https://collectionapi.metmuseum.org/public/collection/v1";
const gallery = document.querySelector("#gallery");
const departments = document.querySelector("#departments");

async function getData(url){
    const response = await fetch(url);
    if (!response.ok){
        throw new Error("Request Failed: " + response.status);
    }
    return response.json();
}

async function seeArtworks(){
 gallery.hidden = false;
 departments.hidden = true;
  const frames = document .querySelectorAll(".wide, .tall");

try{
 const data = await getData(`${baseUrl}/objects?departmentIds=17`);
 const ids = data.objectIDs;
 for (const frame of frames){
    frame.textContent = "Loading...";
        for (let i = 0; i < 10; i++){
            const position = Math.floor(Math.random() * ids.length);
            const id = ids.splice(position, 1)[0];
        try{
    const artworkData = await getData(`${baseUrl}/objects/${id}`);
    if (!artworkData.primaryImageSmall){
        throw new Error("Request Failed: This artwork has no image");
    }
        const img = document.createElement("img");
    img.src = artworkData.primaryImageSmall;
    img.alt = artworkData.title;
    frame.innerHTML = "";
    frame.replaceChildren(img);
    break
    }
        catch (error){
            console.error(error);
        }
}  if(!frame.querySelector("img")){
    frame.textContent = "No image available";
}
 }

}catch (error){
    for (const frame of frames){
        frame.textContent = "Artworks not available";
    }
   console.log(error);
}
}



async function seeDepartments(){
    gallery.hidden = true;
    departments.hidden = false;

    try{
        const data = await getData(`${baseUrl}/departments`);

        departments.innerHTML = "";
        for (const department of data.departments){
            const line = document.createElement("p");
            line.textContent = `${department.departmentId}: ${department.displayName}`;
            departments.appendChild(line);        
        }
    }
    catch (error){
        departments.textContent = "Departments not available";
        console.error(error);
    }
}

document.querySelector("#art-btn").addEventListener("click", seeArtworks);
document.querySelector("#dept-btn").addEventListener("click", seeDepartments);
seeArtworks();seeDepartments();

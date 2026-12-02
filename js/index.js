/* Footer section */
const footer = document.createElement("footer");
document.body.appendChild(footer);
const today = new Date();
const thisYear = today.getFullYear();

const copyright = document.createElement('p');
copyright.innerHTML=`&copy; ${thisYear} Miya Simms`;
footer.appendChild(copyright);

/*Skills section*/
let skills = ["JavaScript", "HTML", "CSS", "Adobe Photoshop", "GitHub","Google Analytics"];
const skillsSection = document.getElementById('skills');
const skillsList = skillsSection.querySelector("ul");

for (let i =0; i <skills.length; i++){
    let skill = document.createElement("li");
    skill.textContent = skills[i];
    skillsList.appendChild(skill);
}

/*Message Me form & Message wall*/
const messageForm = document.querySelector('form[name= "leave_message"]');
console.log(messageForm)
messageForm.addEventListener('submit',(event)=> {
event.preventDefault();
let userName= event.target.usersName.value;
let userEmail = event.target.usersEmail.value;
let userMessage = event.target.usersMessage.value;
console.log(userName,userMessage,userEmail);

const messageSection = document.getElementById('messages');
const messageList = messageSection.querySelector('ul');
console.log(messageList);
const newMessage = document.createElement('li');
newMessage.innerHTML =`<a href='mailto:${userEmail}'> ${userName} </a> <span> ${userMessage}</span>`;
 const removeButton = document.createElement('button');
   removeButton.innerHTML = `Remove`;
    removeButton.type = "button";
    removeButton.addEventListener("click" ,function(event){
        const entry = this.parentNode;
        entry.remove();
    });
    newMessage.appendChild(removeButton);
    messageList.appendChild(newMessage);
    
   event.target.reset();
})
/* Fetch projects */
fetch('https://api.github.com/users/miyanotmia/repos')
.then(response => {
    if (!response.ok){
throw new Error ("Request Failed: " + response.status);
    }
   return  response.json();
})
.then(repositories  =>
    {console.log(repositories)
        /* Projects Section */
        const projectSection = document.getElementById('projects');
 const projectList = projectSection.querySelector('ul');

for (let i =0; i <repositories.length; i++){
    const project = document.createElement("li");
    project.textContent = repositories[i].name;
    projectList.appendChild(project);
}

    })
.catch(error => console.error(error));


 
class Activity{
    constructor(id,title,description,imgUrl){
        this.id=id;
        this.title=title;
        this.description=description;
        this.imgUrl=imgUrl;
    }
}

class Repository{
    constructor(){
        this.activities=[];
        this.id=0;
    }
    getAllActivities(){
        return this.activities;
    }
    createActivity(title,description,imgUrl){
        this.id++
        const activity= new Activity(this.id,title,description,imgUrl)
        this.activities.push(activity)
    }
    deleteActivity(id){
        this.activities=this.activities.filter(activity => activity.id !== id)
    }
}

const repo = new Repository();

const Title = document.getElementById("title");
const Descripcion = document.getElementById("descripcion");
const Imagen = document.getElementById("image");
const Add = document.getElementById("add");
const ActivitiesContainer = document.getElementById("activitiesContainer");

const createCard = (activity) => {
    const { id, title, description, imgUrl } = activity; 
    
    const card = document.createElement("div");
    const h3 = document.createElement("h3");
    const p = document.createElement("p");
    const img = document.createElement("img");

    h3.innerText = title;
    p.innerText = description;
    img.src = imgUrl;
    
    card.classList.add('activity-card');
    card.appendChild(img);
    card.appendChild(h3);
    card.appendChild(p);
    
    card.onclick = () => {
        repo.deleteActivity(id);
        alert("la actividad ha sido eliminada con exito")
        renderActivities();
    };

    return card;
}

const renderActivities = () => {
    ActivitiesContainer.innerHTML = "";

    const allActivities = repo.getAllActivities();

    const cards = allActivities.map(act => createCard(act));

    cards.forEach(cardHTML => {
        ActivitiesContainer.appendChild(cardHTML);
    });
};

const Handler = (event) => {
    event.preventDefault();
    const form=document.getElementById("activityForm")
    const title = Title.value;
    const description = Descripcion.value; 
    const imgUrl = Imagen.value;          

    if (!title || !description || !imgUrl) {
        return alert("Por favor, completa todos los campos antes de continuar.");
    }

    repo.createActivity(title, description, imgUrl);
    renderActivities();
    alert("la actividad ha sido creada con exito")
    form.reset()
}

Add.addEventListener('click', Handler);
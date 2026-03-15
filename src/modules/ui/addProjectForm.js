import { addProject } from "../logic/addProjectLogic";


const addProjectContainer = document.createElement('form');
addProjectContainer.classList.add("form-container");
const addProjectInputContainer = document.createElement('div');
const addProjectContainerTitle = document.createElement('h3');
addProjectContainerTitle.innerText = 'Add Project';


//Project Name
const projectNameLabel = document.createElement('label');
projectNameLabel.innerText = 'project name: ';
const projectNameInput = document.createElement('input');
projectNameInput.id = 'input-project-name';

//Category
const projectCategoryLabel = document.createElement('label');
projectCategoryLabel.innerText = 'project category'
const projectCategoryInput = document.createElement('input');
projectCategoryInput.id = "input-project-category";


//COlor
const projectColorLabel = document.createElement('label');
projectColorLabel.innerText = 'project colore'
const projectColorInput = document.createElement('input');
projectColorInput.type = 'color';
projectColorInput.id = "input-project-color";



//Buttons
const proyectButtonAdd = document.createElement('button');
proyectButtonAdd.innerText = 'Add PROYECT'
const proyectButtonClose = document.createElement('button');
proyectButtonClose.innerText = 'Close';
const proyectButtonContainer = document.createElement('div');
proyectButtonContainer.append(proyectButtonAdd, proyectButtonClose);

addProjectInputContainer.append(addProjectContainerTitle, projectNameLabel, projectNameInput, projectCategoryLabel, projectCategoryInput, projectColorLabel, projectColorInput, proyectButtonContainer);
addProjectContainer.append(addProjectInputContainer);

proyectButtonAdd.addEventListener('click', ()=> {

    let name = projectNameInput.value;
    let category = projectCategoryInput.value;
    let color = projectColorInput.value;

    if(!name || !category || !color ){
        alert('Complete todos los campos');
        return;
    }

    addProject(name, category, color);
});

proyectButtonClose.addEventListener('click', () => {
    addProjectContainer.remove();
})

export { addProjectContainer };
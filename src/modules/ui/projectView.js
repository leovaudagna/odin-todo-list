import { projectList } from "../storage/storage";
import { main } from "../render";
import { changeView } from "../logic/navigationLogic";
// import { renderEditProjectView } from "./renderEditProjectView"; // si lo hacés después
// import { deleteProject } from "../logic/deleteProjectLogic"; // si lo tenés

function renderProjectView() {
  main.innerHTML = "";

  // Title
  const projectsSectionTitle = document.createElement("div");
  projectsSectionTitle.id = 'project-title-view-section';
  const projectViewTitle = document.createElement('h1');
  projectViewTitle.innerText = "PROJECTS";

  // Add Project Button
  const addProjectButton = document.createElement("button");
  addProjectButton.innerText = "New Project +";
  addProjectButton.type = "button";
  addProjectButton.id = 'add-project-button'


  projectsSectionTitle.append(projectViewTitle, addProjectButton);

  // Container
  const projectContainer = document.createElement("div");
  projectContainer.id = "project-container";

  // Render Projects
  projectList.forEach((p) => {
    const projectCard = document.createElement("div");
    projectCard.classList.add("project");

    // Name
    const projectName = document.createElement("h4");
    projectName.innerText = p.projectName;

    // Category
    const projectCategory = document.createElement("p");
    projectCategory.innerText = p.projectCategory;

    // Color indicator (mejor que mostrar texto del color)
    const projectColorIndicator = document.createElement("div");
    projectColorIndicator.classList.add("project-color-indicator");
    projectColorIndicator.style.backgroundColor = p.projectColor;

    // Todo List
    const projectTodoList = document.createElement("div");
    projectTodoList.classList.add("project-todo-list");

    p.projectTodos.forEach((t) => {
      const todoItem = document.createElement("p");
      todoItem.innerText = t.todoTitle;
      projectTodoList.append(todoItem);
    });

    // Buttons container
    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("project-buttons");

    const editButton = document.createElement("button");
    editButton.innerText = "Edit";
    editButton.type = "button";

    const deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    deleteButton.type = "button";

    // Events
    editButton.addEventListener("click", () => {
      console.log("Edit project:", p.id);
      // renderEditProjectView(p.id);
    });

    deleteButton.addEventListener("click", () => {
      console.log("Delete project:", p.id);
      // deleteProject(p.id);
      // renderProjectView();
    });

    buttonContainer.append(editButton, deleteButton);

    projectCard.append(
      projectColorIndicator,
      projectName,
      projectCategory,
      projectTodoList,
      buttonContainer
    );

    projectContainer.append(projectCard);
  });

  

  addProjectButton.addEventListener("click", () => {
    changeView("newProject"); // más consistente que appendear directo
  });

  main.append(projectsSectionTitle, projectContainer);
}

export { renderProjectView };
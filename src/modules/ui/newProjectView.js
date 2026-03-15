import { main } from "../render";
import { changeView } from "../logic/navigationLogic";
import { addProject } from "../logic/addProjectLogic"; // asumimos que la vas a tener

function renderNewProjectView() {
  main.innerHTML = "";

  const form = document.createElement("form");
  form.id = "add-project-form";

  const formTitle = document.createElement('h3');
  formTitle.innerText = 'New project'

  // Project name
  const nameLabel = document.createElement("label");
  nameLabel.innerText = "Project Name";

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.id = "input-project-name";

  // Category
  const categoryLabel = document.createElement("label");
  categoryLabel.innerText = "Category";

  const categoryInput = document.createElement("input");
  categoryInput.type = "text";
  categoryInput.id = "input-project-category";

  // Color
  const colorProjectContainer = document.createElement('div');
  colorProjectContainer.id = 'input-color-container';
  const colorLabel = document.createElement("label");
  colorLabel.innerText = "Color";

  const colorInput = document.createElement("input");
  colorInput.type = "color";
  colorInput.id = "input-project-color";
  colorInput.value = "#0B2D72"; // color default

  colorProjectContainer.append(colorLabel, colorInput);

  // Buttons
  const buttonContainer = document.createElement("div");
  buttonContainer.id = "project-form-buttons";

  const addButton = document.createElement("button");
  addButton.type = "submit";
  addButton.innerText = "Create Project";

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.innerText = "Cancel";

  buttonContainer.append(addButton, closeButton);

  form.append(
    formTitle,
    nameLabel,
    nameInput,
    categoryLabel,
    categoryInput,
    colorProjectContainer,
    buttonContainer
  );

  main.append(form);

  // SUBMIT
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const category = categoryInput.value.trim();
    const color = colorInput.value;

    if (!name || !category) {
      alert("Complete todos los campos");
      return;
    }

    addProject(name, category, color);

    changeView("project");
  });

  closeButton.addEventListener("click", () => {
    changeView("project");
  });
}

export { renderNewProjectView };
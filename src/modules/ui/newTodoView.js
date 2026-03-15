import { addTodo } from "../logic/addTodoLogic";
import { projectList } from "../storage/storage";
import { format } from "date-fns";
import { PRIORITIES } from "../storage/constants";
import { main } from "../render";
import { changeView } from "../logic/navigationLogic";

function renderNewTodoView() {
  main.innerHTML = "";

  const addTodoForm = document.createElement("form");
  addTodoForm.id = "add-todo-form";

  //Title
  const todoTitleLabel = document.createElement("label");
  todoTitleLabel.innerText = "Title";
  const todoTitleInput = document.createElement("input");
  todoTitleInput.innerText = "";
  todoTitleInput.id = "input-todo-title";

  //Description
  const todoDescriptionLabel = document.createElement("label");
  todoDescriptionLabel.innerText = "Description";
  const todoDescriptionInput = document.createElement("input");
  todoDescriptionInput.id = "input-todo-description";

  //Date
  const todoDateLabel = document.createElement("label");
  todoDateLabel.innerText = "Date";
  const todoDateInput = document.createElement("input");
  todoDateInput.type = "date";
  todoDateInput.id = "input-todo-date";

  const currentDate = new Date();
  const formatedDate = format(currentDate, "yyyy-MM-dd");
  todoDateInput.min = formatedDate;

  //Priority

  const todoPriorityDiv = document.createElement("div");
  todoPriorityDiv.id = "input-todo-priority";

  const todoPriorityTitle = document.createElement("label");
  todoPriorityTitle.innerText = "Priority:";
  todoPriorityDiv.append(todoPriorityTitle);

  PRIORITIES.forEach((p) => {

    const optionDiv = document.createElement("div");
    optionDiv.classList.add("radio-option");

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "priority";
    input.value = p.value;
    input.id = `priority-${p.value}`;

    const label = document.createElement("label");
    label.innerText = p.label;
    label.htmlFor = input.id;

    optionDiv.append(input, label);
    todoPriorityDiv.append(optionDiv);
  });

  //Project
  const todoProjectLabel = document.createElement("label");
  todoProjectLabel.innerText = "Project";
  todoProjectLabel.htmlFor = "project-select";

  const todoProjectSelect = document.createElement("select");
  todoProjectSelect.id = "project-select";
  todoProjectSelect.name = "project";

  // Option default
  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.innerText = "Select a project";
  defaultOption.disabled = true;
  defaultOption.selected = true;

  todoProjectSelect.append(defaultOption);

  projectList.forEach((p) => {
    const option = document.createElement("option");
    option.value = p.id; // 👈 importante usar el ID
    option.innerText = p.projectName;
    todoProjectSelect.append(option);
  });

  //Buttons
  const todoFormButtons = document.createElement('div');
  todoFormButtons.id = 'todo-form-buttons'
  const todoButtonAdd = document.createElement("button");
  todoButtonAdd.innerText = "Add TODO";
  todoButtonAdd.type = "submit";
  const todoButtonClose = document.createElement("button");
  todoButtonClose.innerText = "Close";
  todoButtonClose.type = "button";
  todoFormButtons.append(todoButtonAdd, todoButtonClose);

  addTodoForm.append(
    todoTitleLabel,
    todoTitleInput,
    todoDescriptionLabel,
    todoDescriptionInput,
    todoDateLabel,
    todoDateInput,
    todoPriorityDiv,
    todoProjectLabel,
    todoProjectSelect,
    todoFormButtons
  );
  main.append(addTodoForm);

  addTodoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let title = todoTitleInput.value;
  let description = todoDescriptionInput.value;
  let date = todoDateInput.value;

  if (!title || !description || !date) {
    alert("Complete todos los campos");
    return;
  }

  const selectedPriority = document.querySelector(
    'input[name="priority"]:checked'
  );

  if (!selectedPriority) {
    alert("Seleccione una prioridad");
    return;
  }

  const priority = selectedPriority.value;

  const projectId = todoProjectSelect.value;

  if (!projectId) {
    alert("Seleccione un proyecto");
    return;
  }

  addTodo(title, description, date, priority, projectId);
  changeView("todo");
  });

  todoButtonClose.addEventListener("click", () => changeView('todo'));
}

export { renderNewTodoView };

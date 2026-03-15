import { main } from "../render";
import { format } from "date-fns";
// import { todoList } from "../storage/storage";
import { projectList } from "../storage/storage";
import { userName } from "../storage/storage";
import { getTodayTodos, getPendingTodos } from "../logic/checkToday";
import todoDateIcon from "../../assets/calendar-range.svg";
import todoLowPriorityIcon from "../../assets/low-level-priority.svg"; 
import todoMediumPriorityIcon from "../../assets/medium-level-priority.svg"; 
import todoHighPriorityIcon from "../../assets/high-level-priority.svg"; 

const currentDate = new Date();
const formatedDate = format(currentDate, "dd MMMM yyyy");

function renderDashboard() {
  main.innerHTML = "";

  const dashboardWelcomeBoard = document.createElement("div");
  dashboardWelcomeBoard.id = "dashboard-welcome-board";
  const dashboardTitle = document.createElement("h2");
  dashboardTitle.innerText = `Welcome back, ${userName}`;
  const dashboardDate = document.createElement("h4");
  dashboardDate.innerHTML = formatedDate;
  //Agregar CLIMA

  //AGREGAR TAREAS PENDIENTES
  const todayTodos = document.createElement("h4");
  const numberOfTodaysTodo = getTodayTodos();
  todayTodos.innerText = `You've got ${numberOfTodaysTodo} ${numberOfTodaysTodo == 1 ? "task" : "tasks"} for today`;

  const pendingTodos = document.createElement("h4");
  const numberPendingTodos = getPendingTodos();
  pendingTodos.innerText = `You've got ${numberPendingTodos} of pending todos`;

  dashboardWelcomeBoard.append(
    dashboardTitle,
    dashboardDate,
    todayTodos,
    pendingTodos,
  );

  const maxTodoIterations = 303;
  const maxProjectsIterations = 300;

  //SOME TODO
  const dashboardTodos = document.createElement("div");
  const dashboardTodosTitle = document.createElement("h2");

  dashboardTodosTitle.innerText = "TODOs";
  dashboardTodosTitle.classList.add("dashboard-titles");
  dashboardTodos.id = "dashboard-todos";

  console.log(projectList);

  const allTodos = projectList.flatMap(p => p.projectTodos);

  allTodos.slice(0, maxTodoIterations).forEach((t) => {
    
    const dashTodo = document.createElement("card");
    dashTodo.classList.add("todo");
    const dashTodoTitle = document.createElement("h4");    
    dashTodoTitle.innerText = t.todoTitle;
    
    const todoDate = document.createElement("span");
    todoDate.classList.add("todo-date");
    const dateIcon = document.createElement("img");
    dateIcon.src = todoDateIcon;
    dateIcon.alt = "Date icon";
    const dateText = document.createElement("span");
    dateText.textContent = t.todoDate;
    todoDate.append(dateIcon, dateText);

    const todoPriority = document.createElement("span");
    todoPriority.classList.add("todo-priorityt");
    const priorityIcon = document.createElement("img");
    if(t.todoPriority === 'Low') { priorityIcon.src = todoLowPriorityIcon; }
    if(t.todoPriority === 'Medium') { priorityIcon.src = todoMediumPriorityIcon; }
    if(t.todoPriority === 'High') { priorityIcon.src = todoHighPriorityIcon; }
    priorityIcon.alt = "Priority icon";
    const priorityText = document.createElement("span");
    priorityText.textContent = t.todoPriority;
    todoPriority.append(priorityIcon, priorityText);
    
    const todoColorContainer = document.createElement('div');
    todoColorContainer.id = 'dash-todo-color-container';

    const proj = projectList.find(p => p.id === t._projectId);
    const todoColorCircle = document.createElement('div'); 
    todoColorCircle.style.backgroundColor = proj.projectColor;
    todoColorCircle.id = 'dash-todo-color';

    const todoColorProjectName = document.createElement('h4');
    todoColorProjectName.innerText = proj.projectName;

    todoColorContainer.append(todoColorCircle, todoColorProjectName);



    dashTodo.append(dashTodoTitle, todoDate, todoPriority, todoColorContainer);
    dashboardTodos.append(dashTodo);
  });

  //SOME PROJECT
  const dashboardProjects = document.createElement("div");
  dashboardProjects.id = "dashboard-projects";

  const dashboardProjectsTitle = document.createElement("h2");
  dashboardProjectsTitle.innerText = "Projects";
  dashboardProjectsTitle.classList.add("dashboard-titles");

  projectList.slice(0, maxProjectsIterations).forEach((p) => {
    const dashProject = document.createElement("div");
    dashProject.classList.add("project");
    const dashProjectName = document.createElement("h4");
    const dashProjectCategory = document.createElement("h5");
    // const dashProjectColor = document.createElement("div");
    // dashProjectColor.id = 'dashboard-project-color';
    dashProject.style.borderBottom = `solid 15px ${p.projectColor}`

    dashProjectName.innerText = p.projectName;
    dashProjectCategory.innerText = p.projectCategory;

    dashProject.append(dashProjectName, dashProjectCategory);
    dashboardProjects.append(dashProject);
  });

  main.append(
    dashboardWelcomeBoard,
    dashboardTodosTitle,
    dashboardTodos,
    dashboardProjectsTitle,
    dashboardProjects,
  );
}

export { renderDashboard };

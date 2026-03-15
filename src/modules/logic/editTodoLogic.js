import { Todo } from "../models/Todo";
// import { todoList } from "../storage/storage";
import { changeView } from "./navigationLogic";

function editTodo(todo, title, description, date, priority, projectId) {

  const [year, month, day] = date.split("-");
  const localDate = new Date(year, month - 1, day);

  // editar propiedades
  todo.todoTitle = title;
  todo.todoDescription = description;
  todo.todoDate = localDate;
  todo.todoPriority = priority;

  // si cambió de proyecto
  if (projectId !== todo.projectId) {

    const oldProject = projectList.find(p => p.id === todo.projectId);
    const newProject = projectList.find(p => p.id === projectId);

    oldProject.removeTodo(todo.todoId);
    newProject.addTodoToProject(todo);

    todo._projectId = projectId;
  }

  changeView("todo");
}

export { editTodo };
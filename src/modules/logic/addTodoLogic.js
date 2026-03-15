import { Todo } from "../models/Todo";
// import { todoList } from "../storage/storage";
import { changeView } from "./navigationLogic";

function addTodo(title, description, date, priority, projectId) {

    const [year, month, day] = date.split('-');
    const localDate = new Date(year, month - 1, day);

    const newTodo = new Todo(title, description, localDate, priority, projectId);
    // todoList.push(newTodo);
    cleanForm();
    changeView('todo');
}

function cleanForm(){
    document.getElementById('input-todo-title').value = '';
    document.getElementById('input-todo-description').value = '';
    document.getElementById('input-todo-date').value = '';
    document.getElementById('input-todo-priority').value = '';

    document.querySelectorAll('input[name="priority"]').forEach(r => r.checked = false);
    document.querySelectorAll('input[name="project"]').forEach(r => r.checked = false);
}

export { addTodo };  
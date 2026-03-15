import { main } from "../render.js";
import { projectList } from "../storage/storage.js";
import todoEditIcon from "../../assets/square-edit-outline.svg";
import todoDeleteIcon from "../../assets/delete.svg";
import todoDateIcon from "../../assets/calendar-range.svg";
import todoDescriptionIcon from "../../assets/text.svg";
import todoPriorityIcon from "../../assets/circle.svg"; 
import { changeView } from "../logic/navigationLogic.js";
import { deleteTodo } from "../logic/deleteTodo.js";
import { renderEditTodoView } from "./editTodoView.js";

function renderTodoView(todoList){
    console.log("renderTodoView ejecutándose");
    main.innerHTML = '';

    //SECTION TITLE
    const todoSectionTitle = document.createElement('div');
    const todoViewTitle = document.createElement('h1');
    todoViewTitle.innerText = "TODOs";
    todoSectionTitle.classList.add('todo-title-view-section')

     //ADD TODO CONTAINER
    const addTodoButton = document.createElement('button');
    addTodoButton.id = 'add-todo-button'
    addTodoButton.textContent = 'New TODO +';

    todoSectionTitle.append(todoViewTitle, addTodoButton);

    const todoContainer = document.createElement('div');
    todoContainer.id = 'todo-view';

projectList.forEach(p => {
  p.projectTodos.forEach(t => {
        const newTodo = document.createElement('div');
        newTodo.classList.add("todo");

        const todoInfo = document.createElement('div');
        todoInfo.classList.add('todo-info');   

        const proj = projectList.find(p => p.id === t._projectId);
        if (proj) newTodo.style.borderLeft = `5px solid ${proj.projectColor}`;
        const todoTitle = document.createElement('h2');
        
        //Description
        const todoDescription = document.createElement('span');
        todoDescription.classList.add('todo-description');
        const descriptionIcon = document.createElement('img');
        descriptionIcon.src = todoDescriptionIcon;
        descriptionIcon.alt = 'Description icon';
        const descriptionText = document.createElement('span');
        descriptionText.textContent = t.todoDescription;
        todoDescription.append(descriptionIcon, descriptionText);

        //Date
        const todoDate = document.createElement('span');
        todoDate.classList.add('todo-date');
        const dateIcon = document.createElement('img');
        dateIcon.src = todoDateIcon;
        dateIcon.alt = 'Date icon';
        const dateText = document.createElement('span');
        dateText.textContent = t.todoDate;
        todoDate.append(dateIcon, dateText);

        //Priority
        const todoPriority = document.createElement('span');
        todoPriority.classList.add('todo-priorityte');
        const priorityIcon = document.createElement('img');
        priorityIcon.src = todoPriorityIcon;
        priorityIcon.alt = 'Priority icon';
        const priorityText = document.createElement('span');
        priorityText.textContent = t.todoPriority;
        todoPriority.append(priorityIcon, priorityText);

        todoInfo.append(todoTitle, todoDescription, todoDate, todoPriority);

        //Buttons
        const todoButtons = document.createElement('div');
        todoButtons.classList.add('todo-buttons');   

        const editButton = document.createElement('button')        
        // editButton.textContent = 'Edit';
        const editButtonIcon = document.createElement('img');
        editButtonIcon.src = todoEditIcon;
        editButton.append(editButtonIcon);
        
        const deleteButton = document.createElement('button');
        // deleteButton.textContent = 'Delete'
        const deleteButtonIcon = document.createElement('img');
        deleteButtonIcon.src = todoDeleteIcon;
        deleteButton.append(deleteButtonIcon);

        todoButtons.append(editButton, deleteButton);
        todoTitle.textContent = t.todoTitle;

        newTodo.append(todoInfo, todoButtons);

        todoContainer.append(newTodo);

        editButton.addEventListener('click', () => {
            renderEditTodoView(t);
        })

        deleteButton.addEventListener('click', () => {
            deleteTodo(t);
            renderTodoView(todoList);
        })
    })
    });   
    
    addTodoButton.addEventListener('click', () => {
        changeView('newTodo');
    })

    main.append(todoSectionTitle, todoContainer);
}


export { renderTodoView }
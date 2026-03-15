// import { todoList } from "../storage/storage"; 
import { renderTodoView } from "../ui/todoView";
import { renderDashboard } from "../ui/dashboardView";
import { renderProjectView } from "../ui/projectView";
import { renderNewTodoView } from "../ui/newTodoView";
import { renderNewProjectView } from "../ui/newProjectView";
import { renderEditTodoView } from "../ui/editTodoView";

let currentView = "dashboard";

function changeView(view){
    currentView = view;
    updateView(view);
}

function updateView(){
    if(currentView == "todo"){
        renderTodoView();
    }

    if(currentView == "dashboard"){
        renderDashboard();
    }

    if(currentView == "project"){
        renderProjectView();
    }

    if(currentView == "newTodo"){
        renderNewTodoView();
    }

    if(currentView == 'newProject'){
        renderNewProjectView();
    }

    if(currentView == 'editTodo'){
        renderEditTodoView();
    }
}

export { changeView };
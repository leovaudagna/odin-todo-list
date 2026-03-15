import { Todo } from "./Todo";

export class Project {
    constructor(projectName, category, color){
        this.id = crypto.randomUUID();
        this._projectName = projectName;
        this._category = category;
        this._color = color;
        this._projectTodos = [];
    }

    get projectName(){
        return this._projectName;
    }

    get projectCategory(){
        return this._category;
    }

    get projectColor(){
        return this._color;
    }

    get projectTodos(){
        return this._projectTodos;
    }

    
    addTodoToProject(todo){
        this._projectTodos.push(todo);
    }

    removeTodo(todoId) {
        this._projectTodos = this._projectTodos.filter(
            t => t.id !== todoId);
    }
}
import { projectList } from "../storage/storage";

function deleteTodo(todo) {

    const project = projectList.find(
        p => p.id === todo._projectId
    );

    if (!project) return;

    project.removeTodo(todo.id);
}


export { deleteTodo };
import { Project } from "../models/Project";
import { projectList } from "../storage/storage";
import { changeView } from "./navigationLogic";


function addProject(name, category, color) {
    const newProject = new Project(name, category, color);
    projectList.push(newProject);
    changeView('project');    
}



export { addProject }; 
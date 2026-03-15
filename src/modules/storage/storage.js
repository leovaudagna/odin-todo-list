import { Project } from "../models/Project";
import { Todo } from "../models/Todo";


//USER
let userName = 'Leonardo';

//LIST
let projectList = [];
// let todoList = [];


//PROJECT
let projectDefault = new Project('Default', 'General', 'red');
let projectPersonal = new Project('Personal', 'Personal', 'blue');
let projectFundacionArteviva = new Project('Fundacion Arteviva', 'Trabajo', 'yellow');

projectList.push(
    projectDefault,
    projectPersonal,
    projectFundacionArteviva
);

//TODO
let todoUno = new Todo(
    'Subir video',
    'Subir video resumen de los suizos',
    new Date(2026, 1, 18),
    'High',
    projectFundacionArteviva.id
);

let todoDos = new Todo(
    'Ir de compras',
    'Comprar verduras',
    new Date(2026, 1, 18),
    'Low',
    projectPersonal.id
);

let todoTres = new Todo(
    'Ir de compras',
    'Comprar verduras',
    new Date(2026, 1, 19),
    'Low',
    projectPersonal.id
);

let todoCuatro = new Todo(
    'Ir de compras',
    'Comprar verduras',
    new Date(2026, 1, 20),
    'Low',
    projectDefault.id
);

let todoCinco = new Todo(
    'Ir de compras',
    'Comprar verduras',
    new Date(2026, 1, 21),
    'Low',
    projectPersonal.id
);

// todoList.push(todoUno, todoDos, todoTres, todoCuatro, todoCinco);

projectFundacionArteviva.addTodoToProject(todoUno);
projectPersonal.addTodoToProject(todoDos);


export { userName, projectList};
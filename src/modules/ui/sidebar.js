import { changeView } from "../logic/navigationLogic";
import { userName } from "../storage/storage";
import dashboardIcon from "../../assets/view-dashboard.svg";
import todoIcon from "../../assets/list-status.svg";
import projectIcon from "../../assets/folder-outline.svg";



const sidebar = document.createElement('aside');
sidebar.id = 'sidebar';

const sidebarProfile = document.createElement('div');
sidebarProfile.id = 'sidebar-profile';
const profileName = document.createElement('p');
profileName.innerText = userName;
sidebarProfile.append(profileName);

const sidebarOptions = document.createElement('ul');
sidebarOptions.id = 'sidebar-buttons';



const nav = document.createElement('nav');


function createSidebarItem(text, iconPath, viewName) {
    const li = document.createElement('li');

    const button = document.createElement('button');

    const icon = document.createElement('img');
    icon.src = iconPath;
    icon.alt = text;
    icon.classList.add('sidebar-icon');

    const span = document.createElement('span');
    span.innerText = text;

    button.append(icon, span);

    button.addEventListener('click', () => {
        changeView(viewName);
    });

    li.append(button);
    return li;
}

const buttonDashboard = createSidebarItem(
    'Dashboard',
    dashboardIcon,
    'dashboard'
);

const buttonTodo = createSidebarItem(
    'Todos',
    todoIcon,
    'todo'
);

const buttonProject = createSidebarItem(
    'Projects',
    projectIcon,
    'project'
);

const projectSidebarList = document.createElement('ul');
projectSidebarList.id = 'sidebar-project-list';


sidebarOptions.append(
    buttonDashboard,
    buttonTodo,
    buttonProject,
    projectSidebarList
);

nav.append(sidebarOptions);

const sidebarLogout = document.createElement('div');
sidebarLogout.id = 'sidebar-logout';

const buttonLogOut = document.createElement('button');
buttonLogOut.innerText = 'Logout';

sidebarLogout.append(buttonLogOut);

sidebar.append(
    sidebarProfile,
    nav,
    sidebarLogout
);


export { sidebar, projectSidebarList };


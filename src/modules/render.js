import "../styles/main.css";
import { sidebar } from "./ui/sidebar";
import { changeView } from "./logic/navigationLogic";

const main = document.createElement('div');
main.id = 'main';

document.body.append(sidebar, main);

function initialLayout(){
    document.body.innerHTML = '';
    document.body.append(sidebar, main);
    changeView('todo');
}



export { main, initialLayout };




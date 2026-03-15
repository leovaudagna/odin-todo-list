// import { todoList } from "../storage/storage";
import { format } from "date-fns";
import { isBefore } from "date-fns";
import { projectList } from "../storage/storage";

const allTodos = projectList.flatMap(p => p.projectTodos);

function getTodayTodos(){

    const currentDate = format(new Date(), 'EEEE dd MMMM yyyy');
    let numberOfTodaysTodo = 0;  

    allTodos.forEach( (t) => {
        if(t.todoDate === currentDate){
            numberOfTodaysTodo++;
        }
    })
    return numberOfTodaysTodo;
}

function getPendingTodos(){

    const currentDate = format(new Date(), 'EEEE dd MMMM yyyy');
    let numberPendingTodos = 0;
    allTodos.forEach( (t) => {
        if(isBefore(t.todoDate, currentDate)){
            numberPendingTodos++;
        }
    })

    return numberPendingTodos;

}


export { getTodayTodos, getPendingTodos };



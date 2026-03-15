import { format } from "date-fns";

export class Todo {

  constructor(todoTitle, todoDescription, todoDate, todoPriority, projectId){
    this._id = crypto.randomUUID();
    this._todoTitle = todoTitle;
    this._todoDescription = todoDescription;
    this._todoDate = todoDate;
    this._todoPriority = todoPriority;
    this._projectId = projectId;
  }

  get todoTitle() {
    return this._todoTitle;
  }

  set todoTitle(value) {
    this._todoTitle = value;
  }

  get todoDescription() {
    return this._todoDescription;
  }

  set todoDescription(value) {
    this._todoDescription = value;
  }

  get todoDateNoFormat(){
    return this._todoDate;
  }

  get todoDate() {
    return format(new Date(this._todoDate), 'EEEE dd MMMM yyyy');
  }

  set todoDate(value) {
    this._todoDate = value;
  }

  get todoPriority(){
    return this._todoPriority;
  }

  set todoPriority(value) {
    this._todoPriority = value;
  }

  get projectId(){
    return this._projectId;
  }

  set projectId(value) {
    this._projectId = value;
  }

  get todoId(){
    return this._id;
  }
}
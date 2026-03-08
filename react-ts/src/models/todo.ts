export class Todo {
  id: string;
  text: string;
  constructor(incomingTodo: string) {
    this.text = incomingTodo;
    this.id = Date.now().toString();
  }
}

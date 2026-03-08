/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';
import { Todo } from '../models/todo';

type TodoContextObj = {
  todos: Todo[];
  addTodo: (text: string) => void;
  deleteTodo: (id: string) => void;
};
const TodoContext = createContext<TodoContextObj>({
  todos: [],
  addTodo: () => {},
  deleteTodo: () => {},
});

const useTodoContext = () => {
  return useContext(TodoContext);
};

export const TodoContextProvider: React.FC<{ children: React.ReactNode }> = props => {
  const [todos, setTodos] = useState<Todo[]>([new Todo('Item 1')]);
  const addTodo = (text: string) => {
    const newTodo = new Todo(text);
    setTodos(prev => prev.concat(newTodo));
  };
  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id != id));
  };
  return (
    <TodoContext.Provider value={{ todos, addTodo, deleteTodo }}>
      {props.children}
    </TodoContext.Provider>
  );
};

export default useTodoContext;

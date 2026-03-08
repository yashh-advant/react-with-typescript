import type React from 'react';
import useTodoContext from '../store/TodoProvider';
import Todo from './Todo';
import classes from './Todos.module.css';
const Todos: React.FC = () => {
  const { todos, deleteTodo } = useTodoContext();
  console.log(todos);

  return (
    <ul className={classes.todos}>
      {todos.map(item => (
        // <li key={item.id}>{item.text}</li>
        <Todo
          key={item.id}
          text={item.text}
          deleteTodo={() => {
            deleteTodo(item.id);
          }}
        />
      ))}
    </ul>
  );
};

export default Todos;

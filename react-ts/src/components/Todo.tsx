import type React from 'react';
import classes from './Todo.module.css';
const Todo: React.FC<{ text: string; deleteTodo: () => void }> = props => {
  return (
    <li className={classes.item} onClick={props.deleteTodo}>
      {props.text}
    </li>
  );
};

export default Todo;

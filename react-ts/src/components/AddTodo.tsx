import React, { useRef } from 'react';
import useTodoContext from '../store/TodoProvider';
import classes from './NewTodo.module.css';

const AddTodo: React.FC = () => {
  const { addTodo } = useTodoContext();
  const inputElement = useRef<HTMLInputElement>(null);
  const handleOnClick = (event: React.FormEvent) => {
    event.preventDefault();
    const todoText = inputElement.current!.value;
    addTodo(todoText);
    inputElement.current!.value = '';
  };

  return (
    <>
      <form className={classes.form} onSubmit={handleOnClick}>
        <label htmlFor="text">Enter Your Todo</label>
        <input type="text" id="text" ref={inputElement} />
        <button>Add Todo</button>
      </form>
    </>
  );
};

export default AddTodo;

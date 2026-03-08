import AddTodo from './components/AddTodo';
import Todos from './components/Todos';
import { TodoContextProvider } from './store/TodoProvider';

function App() {
  return (
    <>
      <TodoContextProvider>
        <AddTodo />
        <Todos />
      </TodoContextProvider>
    </>
  );
}

export default App;

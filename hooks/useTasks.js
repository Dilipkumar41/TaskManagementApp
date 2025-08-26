import { useTaskContext } from "@/context/TaskContext";

export default function useTasks() {
  const { tasks, dispatch } = useTaskContext();

  const addTask = (text) => dispatch({ type: "ADD_TASK", payload: text });
  const removeTask = (id) => dispatch({ type: "REMOVE_TASK", payload: id });
  const toggleTask = (id) => dispatch({ type: "TOGGLE_TASK", payload: id });

  return { tasks, addTask, removeTask, toggleTask };
}

import "@/styles/globals.css";
import { TaskProvider } from "@/context/TaskContext";

export default function MyApp({ Component, pageProps }) {
  return (
    <TaskProvider initialTasks={pageProps.tasks || []}>
      <Component {...pageProps} />
    </TaskProvider>
  );
}

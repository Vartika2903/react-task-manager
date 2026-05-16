import { useEffect, useState } from "react";
import Header from "./components/Header";
import ProgressSection from "./components/ProgressSection";
import InputItems from "./components/InputItems";
import TaskCard from "./components/TaskCard";
import TaskList from "./components/TaskList";
import FilterTasks from "./components/FilterTasks";

function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [filter, setFilter] = useState("all");
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem("isDark");
    return savedTheme ? JSON.parse(savedTheme) : "";
  });

  const categories = [
    {
      name: "Personal",
      color: "blue",
    },
    {
      name: "Work",
      color: "purple",
    },
    {
      name: "Learning",
      color: "green",
    },
    {
      name: "Health",
      color: "orange",
    },
  ];

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("isDark", JSON.stringify(isDark));
  }, [tasks, isDark]);

  // function to add tasks
  const addTask = () => {
    if (input.trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
      category: category,
      taskPriority: priority,
    };

    setTasks((tasks) => [...tasks, newTask]);

    setInput("");
    setCategory("");
    console.log(tasks);
  };

  // Delete task function
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((item) => item.id !== id));
  };

  // completed tasks function
  const completeTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
  });

  //to calculate progress till now
  let completedTask = tasks.filter((task) => {
    return task.completed;
  }).length;
  let totalTasks = tasks.length;
  let progress = parseInt((completedTask / totalTasks) * 100);

  // console.log(totalTasks);
  // console.log(completedTask);
  // console.log(progress);
  const testData = [
    {
      // bgcolor: "orange",
      currentProgress: progress,
    },
  ];

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div
      className={`${isDark ? "dark" : ""} min-h-screen bg-[#F6F7FB]  m-auto dark:bg-[#0b1326] transition-colors duration-500`}
    >
      <Header toggleTheme={toggleTheme} isDark={isDark} />

      {testData.map((item, idx) => (
        <ProgressSection
          key={idx}
          user={"User"}
          bgcolor={item.bgcolor}
          progress={item.currentProgress}
          totalTasks={totalTasks}
          completedTask={completedTask}
        />
      ))}
      <InputItems
        input={input}
        setInput={setInput}
        addTask={addTask}
        setCategory={setCategory}
        category={category}
        categories={categories}
      />
      <FilterTasks setFilter={setFilter} activeFilter={filter} />
      {filteredTasks.length > 0 ? (
        <TaskList
          tasks={filteredTasks}
          deleteTask={deleteTask}
          completeTask={completeTask}
        />
      ) : (
        <p className="w-[90%] md:w-[60%] m-auto  p-5 text-center text-md mb-2">
          No tasks yet!
        </p>
      )}
    </div>
  );
}

export default App;

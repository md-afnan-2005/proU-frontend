import { useState, useEffect } from "react";
import { mockData } from "./data/mockData";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import TaskFilter from "./components/TaskFilter";
import EmployeeList from "./components/EmployeeList";
import AddTaskForm from "./components/AddTaskForm";
import "./styles/app.css";

export default function App() {

  const [employees, setEmployees] = useState(
    () => JSON.parse(localStorage.getItem("data")) || mockData.employees
  );

  const [status, setStatus] = useState("All");

  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(employees));
  }, [employees]);

  const updateTaskStatus = (empId, taskId, newStatus) => {
    setEmployees(prev =>
      prev.map(emp =>
        emp.id === empId
          ? {
            ...emp,
            tasks: emp.tasks.map(t =>
              t.id === taskId ? { ...t, status: newStatus } : t
            )
          }
          : emp
      )
    );
  };

  return (
    <div className="container">
      <Header />
      <Dashboard employees={employees} />
      <TaskFilter status={status} setStatus={setStatus} />
      <AddTaskForm employees={employees} setEmployees={setEmployees} />
      <EmployeeList
        employees={employees}
        status={status}
        updateTaskStatus={updateTaskStatus}
      />
    </div>
  );
}

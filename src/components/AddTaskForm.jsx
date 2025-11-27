import { v4 } from "uuid";
export default function AddTaskForm({ employees, setEmployees }) {
    const handleSubmit = e => {
        e.preventDefault();
        const empId = +e.target.empId.value;
        const newTask = { id: v4(), title: e.target.title.value, status: e.target.status.value };
        setEmployees(prev => prev.map(emp => emp.id === empId ? { ...emp, tasks: [...emp.tasks, newTask] } : emp));
    };
    return (
        <div className="card">
            <h2>Add New Task</h2>
            <form onSubmit={handleSubmit}>
                <select name="empId">
                    {employees.map(e => <option value={e.id} key={e.id}>{e.name}</option>)}
                </select>
                <input name="title" placeholder="Task title" />
                <select name="status">
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                </select>
                <button className="btn btn-primary">Add Task</button>
            </form>
        </div>);
}

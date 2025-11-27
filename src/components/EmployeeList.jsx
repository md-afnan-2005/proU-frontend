import TaskList from "./TaskList";

export default function EmployeeList({ employees, status, updateTaskStatus }) {
    return (
        <div>
            {employees.map(emp => (
                <div key={emp.id} className="employee-card">
                    <h3>{emp.name} ({emp.role})</h3>
                    <TaskList
                        tasks={emp.tasks}
                        status={status}
                        empId={emp.id}
                        updateTaskStatus={updateTaskStatus}
                    />
                </div>
            ))}
        </div>
    );
}

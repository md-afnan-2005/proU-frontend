export default function Dashboard({ employees }) {
    const tasks = employees.flatMap(e => e.tasks);
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === "Completed").length;
    return (
        <div className="card">
            <h2>Dashboard Summary</h2>
            <p>Total Tasks: {total}</p>
            <p>Completed: {completed} ({Math.round((completed / total) * 100)}%)</p>
        </div>
    );
}

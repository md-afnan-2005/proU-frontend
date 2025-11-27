export default function TaskList({ tasks, status, empId, updateTaskStatus }) {

    if (!Array.isArray(tasks)) return null;

    const filtered =
        status === "All" ? tasks : tasks.filter(t => t.status === status);

    return (
        <div>
            {filtered.map(t => (
                <div key={t.id} className="task">
                    <strong>{t.title}</strong>

                    <select
                        value={t.status}
                        onChange={e => updateTaskStatus(empId, t.id, e.target.value)}
                        style={{ marginLeft: "10px" }}
                    >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>
            ))}
        </div>
    );
}

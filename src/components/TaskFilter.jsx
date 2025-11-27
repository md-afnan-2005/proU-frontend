export default function TaskFilter({ status, setStatus }) {
    return (
        <div className="card flex">
            <button className={`filter-btn ${status === "All" ? "active" : ""}`} onClick={() => setStatus("All")}>All</button>
            <button className={`filter-btn ${status === "Pending" ? "active" : ""}`} onClick={() => setStatus("Pending")}>Pending</button>
            <button className={`filter-btn ${status === "In Progress" ? "active" : ""}`} onClick={() => setStatus("In Progress")}>In Progress</button>
            <button className={`filter-btn ${status === "Completed" ? "active" : ""}`} onClick={() => setStatus("Completed")}>Completed</button>
        </div>
    );
}

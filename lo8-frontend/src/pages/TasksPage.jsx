import { useEffect, useMemo, useState } from "react";
import { tasksApi } from "../api/client.js";
import "../styles/forms.css";
import "../styles/tasks.css";

const STATUSES = ["todo", "doing", "done"];
const FILTERS = ["all", ...STATUSES];

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");
  const [saving, setSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  async function loadTasks() {
    setError("");
    setLoading(true);
    try {
      const data = await tasksApi.list();
      setTasks(data.tasks || []);
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  const statusCounts = useMemo(() => {
    return STATUSES.reduce((counts, value) => {
      counts[value] = tasks.filter((task) => task.status === value).length;
      return counts;
    }, {});
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesStatus =
        statusFilter === "all" || task.status === statusFilter;
      if (!matchesStatus) return false;
      if (!query) return true;

      const haystack = `${task.title} ${task.description || ""}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [tasks, searchQuery, statusFilter]);

  async function handleCreate(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const data = await tasksApi.create({
        title: title.trim(),
        description: description.trim(),
        status,
      });
      setTasks((prev) => [data.task, ...prev]);
      setTitle("");
      setDescription("");
      setStatus("todo");
    } catch (err) {
      setError(err.message || "Failed to create task");
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusChange(taskId, nextStatus) {
    setError("");
    try {
      const data = await tasksApi.update(taskId, { status: nextStatus });
      setTasks((prev) =>
        prev.map((task) => (task._id === taskId ? data.task : task))
      );
    } catch (err) {
      setError(err.message || "Failed to update task");
    }
  }

  async function handleDelete(taskId) {
    if (!window.confirm("Delete this task?")) return;
    setError("");
    try {
      await tasksApi.remove(taskId);
      setTasks((prev) => prev.filter((task) => task._id !== taskId));
    } catch (err) {
      setError(err.message || "Failed to delete task");
    }
  }

  return (
    <section className="panel">
      <div className="tasks-header">
        <div>
          <h1>Tasks</h1>
          <p>Create, update, and track work via the LO7 API.</p>
        </div>
        <span className="badge">LO10 · dynamic filters</span>
      </div>

      {error ? <p className="form-error">{error}</p> : null}

      <form className="task-create" onSubmit={handleCreate}>
        <div className="task-create-grid">
          <div className="field">
            <label htmlFor="task-title">Title</label>
            <input
              id="task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Finish LO10 screenshots"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="task-status">Status</label>
            <select
              id="task-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {STATUSES.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button className="btn" type="submit" disabled={saving}>
              {saving ? "Adding…" : "Add task"}
            </button>
          </div>
        </div>

        <div className="field">
          <label htmlFor="task-description">Description</label>
          <textarea
            id="task-description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional details"
          />
        </div>
      </form>

      <div className="task-toolbar">
        <div className="field task-search">
          <label htmlFor="task-search">Search</label>
          <input
            id="task-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by title or description"
          />
        </div>

        <div className="filter-chips" role="group" aria-label="Status filter">
          {FILTERS.map((value) => {
            const count =
              value === "all" ? tasks.length : statusCounts[value] || 0;
            return (
              <button
                key={value}
                type="button"
                className={`filter-chip ${
                  statusFilter === value ? "is-active" : ""
                }`}
                onClick={() => setStatusFilter(value)}
              >
                {value} ({count})
              </button>
            );
          })}
        </div>

        <p className="filter-summary">
          Showing {filteredTasks.length} of {tasks.length} tasks
        </p>
      </div>

      {loading ? (
        <div className="loading-state">Loading tasks…</div>
      ) : tasks.length === 0 ? (
        <div className="empty-state">No tasks yet. Add your first one above.</div>
      ) : filteredTasks.length === 0 ? (
        <div className="empty-state">
          No tasks match this search or filter. Try clearing filters.
        </div>
      ) : (
        <ul className="task-list">
          {filteredTasks.map((task) => (
            <li key={task._id} className="task-card">
              <div>
                <h2>{task.title}</h2>
                {task.description ? (
                  <p className="desc">{task.description}</p>
                ) : null}
                <div className="task-meta">
                  <span className={`status-pill status-${task.status}`}>
                    {task.status}
                  </span>
                </div>
              </div>

              <div className="task-actions">
                <label className="field" style={{ margin: 0 }}>
                  <span className="visually-hidden">Change status</span>
                  <select
                    aria-label={`Status for ${task.title}`}
                    value={task.status}
                    onChange={(e) =>
                      handleStatusChange(task._id, e.target.value)
                    }
                  >
                    {STATUSES.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  className="btn btn-danger"
                  type="button"
                  onClick={() => handleDelete(task._id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

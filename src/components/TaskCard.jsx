function TaskCard({ task, onEdit, onDelete }) {
  const statusClass = task.status.toLowerCase().replaceAll(' ', '-')

  return (
    <article className="task-card">
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`status ${statusClass}`}>{task.status}</span>
      </div>
      <p>{task.description || 'Aucune description.'}</p>
      <div className="task-actions">
        <button className="button edit" type="button" onClick={() => onEdit(task)}>
          Modifier
        </button>
        <button
          className="button delete"
          type="button"
          onClick={() => onDelete(task)}
        >
          Supprimer
        </button>
      </div>
    </article>
  )
}

export default TaskCard

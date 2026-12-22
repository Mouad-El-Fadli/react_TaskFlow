import { useState } from 'react'
import { Link } from 'react-router-dom'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import { useTasks } from '../context/TaskContext'

function TaskListPage() {
  const { tasks, loading, error, loadTasks, updateTask, deleteTask } =
    useTasks()
  const [editingTask, setEditingTask] = useState(null)
  const [actionError, setActionError] = useState('')

  const handleDelete = async (task) => {
    if (!window.confirm(`Supprimer la tâche « ${task.title} » ?`)) {
      return
    }

    setActionError('')
    try {
      await deleteTask(task.id)
    } catch (err) {
      setActionError(err.message)
    }
  }

  const handleUpdate = async (taskData) => {
    await updateTask(editingTask.id, taskData)
    setEditingTask(null)
  }

  return (
    <section className="page">
      <div className="page-heading page-heading-row">
        <div>
          <p className="eyebrow">Organisation</p>
          <h1>Mes tâches</h1>
          <p>Gardez une vue claire sur toutes vos activités.</p>
        </div>
        <Link className="button primary" to="/ajouter">
          + Ajouter une tâche
        </Link>
      </div>

      {error && (
        <div className="alert" role="alert">
          <p>{error}</p>
          <button className="button secondary" type="button" onClick={loadTasks}>
            Réessayer
          </button>
        </div>
      )}
      {actionError && <p className="form-error">{actionError}</p>}

      {loading ? (
        <p className="empty-state">Chargement des tâches...</p>
      ) : tasks.length === 0 ? (
        <div className="empty-state">
          <h2>Aucune tâche pour le moment</h2>
          <p>Commencez par créer votre première tâche.</p>
          <Link className="button primary" to="/ajouter">
            Créer une tâche
          </Link>
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={setEditingTask}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {editingTask && (
        <div className="modal-backdrop" role="presentation">
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-title"
          >
            <div className="modal-header">
              <h2 id="edit-title">Modifier la tâche</h2>
              <button
                type="button"
                className="close-button"
                aria-label="Fermer"
                onClick={() => setEditingTask(null)}
              >
                ×
              </button>
            </div>
            <TaskForm
              initialTask={editingTask}
              onSubmit={handleUpdate}
              onCancel={() => setEditingTask(null)}
              submitLabel="Enregistrer"
            />
          </section>
        </div>
      )}
    </section>
  )
}

export default TaskListPage

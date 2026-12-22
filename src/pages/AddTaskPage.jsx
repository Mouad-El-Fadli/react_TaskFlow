import { useNavigate } from 'react-router-dom'
import TaskForm from '../components/TaskForm'
import { useTasks } from '../context/TaskContext'

function AddTaskPage() {
  const navigate = useNavigate()
  const { addTask } = useTasks()

  const handleSubmit = async (task) => {
    await addTask(task)
    navigate('/')
  }

  return (
    <section className="page">
      <div className="page-heading">
        <p className="eyebrow">Nouvelle tâche</p>
        <h1>Ajouter une tâche</h1>
        <p>Renseignez les informations de votre nouvelle tâche.</p>
      </div>
      <div className="form-panel">
        <TaskForm
          onSubmit={handleSubmit}
          onCancel={() => navigate('/')}
          submitLabel="Ajouter la tâche"
        />
      </div>
    </section>
  )
}

export default AddTaskPage

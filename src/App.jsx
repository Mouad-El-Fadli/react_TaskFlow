import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import AddTaskPage from './pages/AddTaskPage'
import TaskListPage from './pages/TaskListPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<TaskListPage />} />
        <Route path="/ajouter" element={<AddTaskPage />} />
        <Route path="*" element={<TaskListPage />} />
      </Route>
    </Routes>
  )
}

export default App

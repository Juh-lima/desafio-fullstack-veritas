import React, {useEffect, useState} from 'react'
import TaskColumn from '../components/TaskColumn'
import TaskForm from '../components/TaskForm'
import Header from '../components/Header'
import taskService from '../services/taskService'

const STATUS = [
  { key: 'todo', label: 'A Fazer', className: 'todo' },
  { key: 'doing', label: 'Em Progresso', className: 'doing' },
  { key: 'done', label: 'Concluídas', className: 'done' },
]

export default function App(){
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const load = async ()=>{
    setLoading(true); setError(null)
    try{
      const data = await taskService.fetchTasks()
      setTasks(data)
    }catch(e){
      setError('Falha ao carregar tarefas')
    }finally{ setLoading(false) }
  }

  useEffect(()=>{ load() }, [])

  const onCreate = async (t)=>{
    setLoading(true)
    try{
      const created = await taskService.createTask(t)
      setTasks(prev=>[...prev, created])
    }catch(e){
      setError('Falha ao criar tarefa')
    }finally{ setLoading(false) }
  }

  const onUpdate = async (t)=>{
    setLoading(true)
    try{
      const updated = await taskService.updateTask(t)
      setTasks(prev=>prev.map(p=>p.id===updated.id?updated:p))
    }catch(e){
      setError('Falha ao atualizar')
    }finally{ setLoading(false) }
  }

  const onDelete = async (id)=>{
    setLoading(true)
    try{
      await taskService.deleteTask(id)
      setTasks(prev=>prev.filter(p=>p.id!==id))
    }catch(e){
      setError('Falha ao excluir')
    }finally{ setLoading(false) }
  }

  return (
    <div className="app">
      <Header title="Mini Kanban — Desafio Veritas" />
      <section className="controls">
        <TaskForm onCreate={onCreate} />
        {loading && <div className="status">Loading...</div>}
        {error && <div className="error">{error}</div>}
      </section>

      <div className="board">
        {STATUS.map(s=>(
          <TaskColumn
            key={s.key}
            statusKey={s.key}
            title={s.label}
            colClass={s.className}
            tasks={tasks.filter(t=>t.status===s.key)}
            onMove={(task, toStatus)=> onUpdate({...task, status: toStatus})}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </div>

      <footer>
        <small>Backend: http://localhost:8080 — Frontend: vite dev</small>
      </footer>
    </div>
  )
}

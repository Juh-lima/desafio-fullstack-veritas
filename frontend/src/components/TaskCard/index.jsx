import React from 'react'
import './styles.css'

export default function TaskCard({task, statusKey, onMove, onUpdate, onDelete}){
  return (
    <div className="card">
      <h3>{task.title}</h3>
      {task.description && <p>{task.description}</p>}
      <div className="card-actions">
        {statusKey !== 'todo' && <button onClick={()=> onMove(task, 'todo')}>← A Fazer</button>}
        {statusKey !== 'doing' && <button onClick={()=> onMove(task, 'doing')}>Mover → Em Progresso</button>}
        {statusKey !== 'done' && <button onClick={()=> onMove(task, 'done')}>Mover → Concluído</button>}
        <button onClick={()=> {
          const newTitle = prompt('Editar título', task.title)
          if(newTitle!==null){
            const newDesc = prompt('Editar descrição', task.description || '')
            onUpdate({...task, title: newTitle, description: newDesc})
          }
        }}>Editar</button>
        <button className="danger" onClick={()=> { if(confirm('Excluir tarefa?')) onDelete(task.id) }}>Excluir</button>
      </div>
    </div>
  )
}

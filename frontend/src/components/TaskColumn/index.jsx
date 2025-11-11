import React from 'react'
import TaskCard from '../TaskCard'
import './styles.css'

export default function TaskColumn({title, tasks, onMove, onUpdate, onDelete, statusKey, colClass}){
  return (
    <div className={`column ${colClass || ''}`}>
      <h2>{title}</h2>
      <div className="list">
        {tasks.map(t=>(
          <TaskCard
            key={t.id}
            task={t}
            statusKey={statusKey}
            onMove={onMove}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
        {tasks.length===0 && <div className="empty">Nenhuma tarefa</div>}
      </div>
    </div>
  )
}

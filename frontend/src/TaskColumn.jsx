import React from 'react'

export default function TaskColumn({title, tasks, onMove, onUpdate, onDelete, statusKey}){
  return (
    <div className="column">
      <h2>{title}</h2>
      <div className="list">
        {tasks.map(t=>(
          <div className="card" key={t.id}>
            <h3>{t.title}</h3>
            {t.description && <p>{t.description}</p>}
            <div className="card-actions">
              {statusKey !== 'todo' && <button onClick={()=> onMove(t, 'todo')}>← A Fazer</button>}
              {statusKey !== 'doing' && <button onClick={()=> onMove(t, 'doing')}>Mover → Em Progresso</button>}
              {statusKey !== 'done' && <button onClick={()=> onMove(t, 'done')}>Mover → Concluído</button>}
              <button onClick={()=> {
                const newTitle = prompt('Editar título', t.title)
                if(newTitle!==null){
                  const newDesc = prompt('Editar descrição', t.description || '')
                  onUpdate({...t, title: newTitle, description: newDesc})
                }
              }}>Editar</button>
              <button onClick={()=> { if(confirm('Excluir tarefa?')) onDelete(t.id) }}>Excluir</button>
            </div>
          </div>
        ))}
        {tasks.length===0 && <div className="empty">Nenhuma tarefa</div>}
      </div>
    </div>
  )
}

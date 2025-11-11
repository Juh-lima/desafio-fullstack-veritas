import React, {useState} from 'react'
import './styles.css'

export default function TaskForm({onCreate}){
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')

  const submit = (e)=>{
    e.preventDefault()
    if(!title.trim()) return alert('Título obrigatório')
    onCreate({title: title.trim(), description: desc.trim(), status: 'todo'})
    setTitle(''); setDesc('')
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <input placeholder="Título" value={title} onChange={e=>setTitle(e.target.value)} />
      <input placeholder="Descrição (opcional)" value={desc} onChange={e=>setDesc(e.target.value)} />
      <button type="submit" className="btn-primary">Adicionar</button>
    </form>
  )
}

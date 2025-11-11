const BASE = 'http://localhost:8080'

export async function fetchTasks(){
  const r = await fetch(BASE + '/tasks')
  if(!r.ok) throw new Error('fetch failed')
  return r.json()
}

export async function createTask(t){
  const r = await fetch(BASE + '/tasks', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(t)
  })
  if(!r.ok) throw new Error('create failed')
  return r.json()
}

export async function updateTask(t){
  const r = await fetch(BASE + '/tasks', {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(t)
  })
  if(!r.ok) throw new Error('update failed')
  return r.json()
}

export async function deleteTask(id){
  const r = await fetch(BASE + '/tasks?id=' + id, { method: 'DELETE' })
  if(r.status === 204) return
  throw new Error('delete failed')
}

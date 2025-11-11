const BASE = 'http://localhost:8080'

async function handleResp(res){
  if(res.status === 204) return null
  if(!res.ok) throw new Error('network error')
  return res.json()
}

export default {
  get: (path)=> fetch(BASE + path).then(handleResp),
  post: (path, body)=> fetch(BASE + path, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)}).then(handleResp),
  put: (path, body)=> fetch(BASE + path, {method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)}).then(handleResp),
  delete: (path)=> fetch(BASE + path, {method:'DELETE'}).then(handleResp),
}

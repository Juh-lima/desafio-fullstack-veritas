import http from '../api/http'

export default {
  fetchTasks: async ()=> {
    return http.get('/tasks')
  },
  createTask: async (t)=> {
    return http.post('/tasks', t)
  },
  updateTask: async (t)=> {
    return http.put('/tasks', t)
  },
  deleteTask: async (id)=> {
    return http.delete('/tasks?id=' + id)
  }
}

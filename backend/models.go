package main

import (
    "sync"
)

// Task model
type Task struct {
    ID          int    `json:"id"`
    Title       string `json:"title"`
    Description string `json:"description,omitempty"`
    Status      string `json:"status"` // todo, doing, done
}

func (t Task) IsValidStatus() bool {
    switch t.Status {
    case "todo", "doing", "done":
        return true
    default:
        return false
    }
}

// In-memory store
type InMemoryStore struct {
    mu    sync.Mutex
    next  int
    tasks map[int]Task
}

func NewInMemoryStore() *InMemoryStore {
    return &InMemoryStore{
        next:  1,
        tasks: make(map[int]Task),
    }
}

func (s *InMemoryStore) Create(t Task) Task {
    s.mu.Lock()
    defer s.mu.Unlock()
    t.ID = s.next
    s.next++
    s.tasks[t.ID] = t
    return t
}

func (s *InMemoryStore) GetAll() []Task {
    s.mu.Lock()
    defer s.mu.Unlock()
    out := make([]Task, 0, len(s.tasks))
    for _, v := range s.tasks {
        out = append(out, v)
    }
    return out
}

func (s *InMemoryStore) Update(t Task) (Task, bool) {
    s.mu.Lock()
    defer s.mu.Unlock()
    if _, ok := s.tasks[t.ID]; !ok {
        return Task{}, false
    }
    s.tasks[t.ID] = t
    return t, true
}

func (s *InMemoryStore) Delete(id int) bool {
    s.mu.Lock()
    defer s.mu.Unlock()
    if _, ok := s.tasks[id]; !ok {
        return false
    }
    delete(s.tasks, id)
    return true
}

package main

import (
    "encoding/json"
    "io"
    "log"
    "net/http"
    "strconv"
)

var store = NewInMemoryStore()

func tasksHandler(w http.ResponseWriter, r *http.Request) {
    switch r.Method {
    case http.MethodGet:
        tasks := store.GetAll()
        writeJSON(w, http.StatusOK, tasks)
    case http.MethodPost:
        var t Task
        if err := json.NewDecoder(r.Body).Decode(&t); err != nil {
            writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid json"})
            return
        }
        if t.Title == "" {
            writeJSON(w, http.StatusBadRequest, map[string]string{"error": "title is required"})
            return
        }
        if !t.IsValidStatus() {
            writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid status"})
            return
        }
        created := store.Create(t)
        writeJSON(w, http.StatusCreated, created)
    case http.MethodPut:
        body, _ := io.ReadAll(r.Body)
        var t Task
        if err := json.Unmarshal(body, &t); err != nil {
            writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid json"})
            return
        }
        if t.ID == 0 {
            writeJSON(w, http.StatusBadRequest, map[string]string{"error": "id is required"})
            return
        }
        if t.Title == "" {
            writeJSON(w, http.StatusBadRequest, map[string]string{"error": "title is required"})
            return
        }
        if !t.IsValidStatus() {
            writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid status"})
            return
        }
        updated, ok := store.Update(t)
        if !ok {
            writeJSON(w, http.StatusNotFound, map[string]string{"error": "not found"})
            return
        }
        writeJSON(w, http.StatusOK, updated)
    case http.MethodDelete:
        q := r.URL.Query().Get("id")
        if q == "" {
            writeJSON(w, http.StatusBadRequest, map[string]string{"error": "id required"})
            return
        }
        id, err := strconv.Atoi(q)
        if err != nil {
            writeJSON(w, http.StatusBadRequest, map[string]string{"error": "invalid id"})
            return
        }
        ok := store.Delete(id)
        if !ok {
            writeJSON(w, http.StatusNotFound, map[string]string{"error": "not found"})
            return
        }
        writeJSON(w, http.StatusNoContent, nil)
    default:
        w.WriteHeader(http.StatusMethodNotAllowed)
    }
}

func writeJSON(w http.ResponseWriter, status int, v interface{}) {
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(status)
    if v != nil {
        if err := json.NewEncoder(w).Encode(v); err != nil {
            log.Println("failed to encode json:", err)
        }
    }
}

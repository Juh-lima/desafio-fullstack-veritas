package main

import (
    "log"
    "net/http"
)

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("/tasks", tasksHandler)

    srv := &http.Server{
        Addr:    ":8080",
        Handler: cors(mux),
    }

    log.Println("Starting backend on http://localhost:8080")
    if err := srv.ListenAndServe(); err != nil {
        log.Fatal(err)
    }
}

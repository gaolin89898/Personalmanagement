package main

import (
	"log"
	"net/http"
	"os"

	"personalmanagement/internal/app"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8090"
	}

	server := app.NewServer(app.NewStore())
	log.Printf("personalmanagement API listening on http://localhost:%s", port)
	if err := http.ListenAndServe(":"+port, server.Handler()); err != nil {
		log.Fatal(err)
	}
}

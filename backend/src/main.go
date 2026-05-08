package main

import (
	"fmt"
	"log"
	"net/http"
	"os"

	"github.com/gorilla/mux"
	"github.com/joho/godotenv"
)

func init() {
	// Load .env file
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found")
	}
}

func main() {
	// Initialize router
	router := mux.NewRouter()

	// API routes
	router.HandleFunc("/health", healthHandler).Methods("GET")
	router.HandleFunc("/api/v1/invoices", listInvoicesHandler).Methods("GET")
	router.HandleFunc("/api/v1/invoices", createInvoiceHandler).Methods("POST")
	router.HandleFunc("/api/v1/invoices/{id}", getInvoiceHandler).Methods("GET")
	router.HandleFunc("/api/v1/escrow", listEscrowHandler).Methods("GET")
	router.HandleFunc("/api/v1/escrow", createEscrowHandler).Methods("POST")
	router.HandleFunc("/api/v1/escrow/{id}/release", releaseEscrowHandler).Methods("POST")

	// Server configuration
	port := os.Getenv("BACKEND_PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Starting AgroStella Backend Server on port %s\n", port)
	if err := http.ListenAndServe(":"+port, router); err != nil {
		log.Fatalf("Server error: %v", err)
	}
}

// Health check endpoint
func healthHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	fmt.Fprintf(w, `{"status":"ok","service":"agrostella-backend"}`)
}

// List invoices
func listInvoicesHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	fmt.Fprintf(w, `{"invoices":[],"total":0}`)
}

// Create invoice
func createInvoiceHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	fmt.Fprintf(w, `{"id":"inv_001","status":"created"}`)
}

// Get invoice details
func getInvoiceHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	fmt.Fprintf(w, `{"id":"inv_001","farmer":"0x...","amount":1000,"status":"active"}`)
}

// List escrow agreements
func listEscrowHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	fmt.Fprintf(w, `{"escrows":[],"total":0}`)
}

// Create escrow
func createEscrowHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	fmt.Fprintf(w, `{"id":"escrow_001","status":"locked"}`)
}

// Release escrow funds
func releaseEscrowHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	fmt.Fprintf(w, `{"id":"escrow_001","status":"released"}`)
}

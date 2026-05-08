.PHONY: build run test clean

build:
	go build -o dist/agrostella-backend ./src/main.go

run:
	go run ./src/main.go

test:
	go test ./...

clean:
	rm -rf dist/

dev:
	go run ./src/main.go

docker-build:
	docker build -t agrostella-backend:latest .

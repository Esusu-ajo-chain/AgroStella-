# Dockerfile for AgroStella Backend

FROM golang:1.22-alpine AS builder

WORKDIR /app

COPY backend/go.mod backend/go.sum ./

RUN go mod download

COPY backend/src ./src

RUN CGO_ENABLED=0 GOOS=linux go build -a -installsuffix cgo -o agrostella-backend ./src/main.go

# Final stage
FROM alpine:latest

RUN apk --no-cache add ca-certificates

WORKDIR /root/

COPY --from=builder /app/agrostella-backend .

EXPOSE 8080

CMD ["./agrostella-backend"]

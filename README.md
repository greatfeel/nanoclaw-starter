# NanoClaw Starter

## Start
docker compose up --build

## Test
curl http://localhost:3000/run \
  -H "Content-Type: application/json" \
  -d '{"input":"build a website"}'

#!/bin/sh


echo "Waiting for database to be ready..."
sleep 8

echo "Running database seed..."
node dist/seed.js

echo "Starting application..."
exec "$@"
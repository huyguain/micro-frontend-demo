#!/bin/bash

echo "Starting Micro Frontend Development Servers..."

# Start MFE1 in background
echo "Starting MFE1 on port 4201..."
cd mfe1 && npx nx serve mfe1 &
MFE1_PID=$!

# Start MFE2 in background
echo "Starting MFE2 on port 4202..."
cd ../mfe2 && npx nx serve mfe2 &
MFE2_PID=$!

# Wait a bit for remotes to start
sleep 10

# Start Shell app
echo "Starting Shell app on port 4200..."
cd ../shell && npx nx serve shell &
SHELL_PID=$!

echo "All servers started!"
echo "Shell: http://localhost:4200"
echo "MFE1: http://localhost:4201"
echo "MFE2: http://localhost:4202"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for user to stop
trap "echo 'Stopping all servers...'; kill $MFE1_PID $MFE2_PID $SHELL_PID; exit" INT
wait

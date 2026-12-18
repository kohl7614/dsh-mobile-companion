#!/bin/sh
# Keep the server->Mac reverse SSH tunnel alive across network changes and sleep.
# The LaunchAgent runs this supervisor and keeps it alive.
while true; do
  /usr/bin/ssh -N -T \
    -o BatchMode=yes \
    -o ExitOnForwardFailure=yes \
    -o ConnectTimeout=15 \
    -o ServerAliveInterval=30 \
    -o ServerAliveCountMax=3 \
    -R 127.0.0.1:17861:127.0.0.1:17861 \
    example-server
  sleep 5
done

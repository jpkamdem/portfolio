#!/bin/bash
docker build \
  -f Dockerfile \
  --target angular \
  -t angular/portfolio:3.0 .
docker run \
  -dtp 4000:4000 \
  --rm \
  --name angular-portfolio \
  -e NG_ALLOWED_HOSTS="localhost,127.0.0.1" \
  angular/portfolio:3.0
docker ps -a
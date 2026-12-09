#!/bin/bash
engine=$1
while [ -z "${engine}" ] || [ "${engine}" != "d" ] && [ "${engine}" != "p" ];
do
  read -p "Podman (p) ou Docker (d) : " engine
done

if [ "${engine}" = "d" ]; then
engine="docker"
else
engine="podman"
fi

${engine} build \
  -f Containerfile \
  --target nginx \
  -t angular/portfolio:3.0 .
${engine} run \
  -dtp 4000:80 \
  --rm \
  --name angular-portfolio \
  angular/portfolio:3.0
${engine} ps -a
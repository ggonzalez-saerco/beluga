#!/bin/bash
docker run --rm -it --name rabbitmq -p 1883:1883 -p 5552:5552 -p 15672:15672 -p 5672:5672 -e RABBITMQ_SERVER_ADDITIONAL_ERL_ARGS='-rabbitmq_stream advertised_host localhost' rabbitmq4stream

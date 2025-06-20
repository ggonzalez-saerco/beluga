# read messages from stream
import asyncio
from rstream import Consumer, AMQPMessage, amqp_decoder, MessageContext

host = 'localhost'
port = 5552  # Note: Streams typically use a different port (e.g., 5552)
username = 'guest'
password = 'guest'
stream_name = 'my_stream'

consumer = Consumer(
    host=host,
    port=port,
    username=username,
    password=password,
)

def on_message(msg: AMQPMessage, message_context: MessageContext):
    print('Got message: {}'.format(msg.body))

async def main():
    await consumer.start()
    await consumer.subscribe(stream_name, on_message, decoder=amqp_decoder)
    await consumer.run()

asyncio.run(main())


import pika

rabbitmq_url = 'amqp://guest:guest@localhost:5672/%2f'
params = pika.URLParameters(rabbitmq_url)
connection = pika.BlockingConnection(params)
channel = connection.channel()

channel.exchange_declare(exchange='test_exchange', exchange_type='topic', durable=True)
channel.queue_declare(queue='my_stream', durable=True, arguments={"x-queue-type": "stream"})
channel.queue_bind(exchange='test_exchange', queue='my_stream', routing_key='#')
channel.queue_bind(exchange='amq.topic', queue='my_stream', routing_key='#')

connection.close()


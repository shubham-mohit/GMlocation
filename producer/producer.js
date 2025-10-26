const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  brokers: ['localhost:9092'],
});

const producer = kafka.producer();

const runProducer = async () => {
    await producer.connect();
    console.log('Kafka Producer connected');
    try {
        await producer.send({
            topic: 'location-topic',
            messages: [
                { value: JSON.stringify({ latitude: 40.7128, longitude: -74.0060 }) },
            ],
        });
        console.log('Message sent successfully');
    } catch (error) {
        console.error('Error in producer:', error);
    }
}

runProducer().catch((err) => {
    console.error('Failed to start producer', err);
    process.exit(1);
})

module.exports = producer;

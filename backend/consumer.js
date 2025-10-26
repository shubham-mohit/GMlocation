const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "location-service",
  brokers: ["localhost:9092"],
});

const consumer = kafka.consumer({ groupId: "location-group" });

const runConsumer = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: "location-topic", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      try {
        const value = message.value.toString();
        const locationData = JSON.parse(value);
        console.log("Received location data:", locationData);
        console.log(`Topic: ${topic}, Partition: ${partition}, Offset: ${message.offset}`);
      } catch (error) {
        console.error("Error processing message:", error);
      }
    },
  });
};

runConsumer().catch((err) => {
  console.error('Failed to start consumer', err);
  process.exit(1);
});

module.exports = consumer;

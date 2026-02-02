const mqtt = require("mqtt");

const BROKER = "mqtt://localhost:1883";
const TOPIC = "mqttpy";

const client = mqtt.connect(BROKER);

client.on("connect", () => {
    console.log("🟢 Node.js listener connected MQTT");
    client.subscribe(TOPIC);
});

client.on("message", (topic, message) => {
    const data = JSON.parse(message.toString());

    if (data.fire) {
        console.log("🔥🔥🔥 BÁO CHÁY 🔥🔥🔥");
        console.log(data);
    } else {
        console.log("✔️ An toàn:", data.temperature + "°C");
    }
});

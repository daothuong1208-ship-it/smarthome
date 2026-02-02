import json
import time
import random
import paho.mqtt.client as mqtt

BROKER = "localhost"
PORT = 1883
TOPIC = "mqttpy"

client = mqtt.Client()
client.connect(BROKER, PORT, 60)

print("🔥 Fire sensor started...")

while True:
    temperature = random.randint(30, 100)
    smoke = random.randint(100, 600)

    data = {
        "deviceId": "FIRE_001",
        "temperature": temperature,
        "smoke": smoke,
        "fire": temperature > 70 or smoke > 400,
        "time": time.strftime("%Y-%m-%d %H:%M:%S")
    }

    client.publish(TOPIC, json.dumps(data))
    print("📤 Sent:", data)

    time.sleep(2)

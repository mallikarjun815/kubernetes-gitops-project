import os
from pymongo import MongoClient

# Connect to MongoDB server
MONGO_URI = os.getenv(
    "MONGO_URI",
    "mongodb://localhost:27017/"
)

client = MongoClient(MONGO_URI)

# Select our project database
db = client["employee_db"]

# Select employees collection
employees_collection = db["employees"]

# Test database connection
try:
    client.admin.command("ping")
    print("MongoDB connected successfully!")
except Exception as error:
    print("MongoDB connection failed:", error)

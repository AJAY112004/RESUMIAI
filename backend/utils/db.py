import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
DB_NAME = os.getenv("MONGO_DB_NAME", "ai_resume_checker")

client = MongoClient(MONGO_URI)
db = client[DB_NAME]

# Collections
resumes_collection = db["resumes"]
analysis_collection = db["analysis"]
users_collection = db["users"]

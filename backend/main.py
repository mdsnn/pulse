from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timedelta
import random

app = FastAPI(title="Analytics Dashboard API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def rand_trend(base, variance=0.15):
    return [round(base * (1 + random.uniform(-variance, variance))) for _ in range(12)]

@app.get("/analytics/overview")
def overview():
    return {
        "revenue":    {"value": 124850, "change": 12.4,  "trend": rand_trend(10000)},
        "users":      {"value": 8342,   "change": 8.1,   "trend": rand_trend(700)},
        "orders":     {"value": 2193,   "change": -3.2,  "trend": rand_trend(180)},
        "conversion": {"value": 3.8,    "change": 0.6,   "trend": rand_trend(3.5, 0.1)},
    }

@app.get("/analytics/revenue")
def revenue():
    months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
    return {
        "labels":   months,
        "revenue":  rand_trend(10000),
        "expenses": rand_trend(6000),
    }

@app.get("/analytics/users")
def users():
    days = [(datetime.now() - timedelta(days=29 - i)).strftime("%b %d") for i in range(30)]
    return {
        "labels":       days,
        "new_users":    [random.randint(40, 200)  for _ in range(30)],
        "active_users": [random.randint(200, 900) for _ in range(30)],
    }

@app.get("/analytics/top-products")
def top_products():
    products = ["Pro Plan", "Starter Pack", "API Access", "Enterprise", "Add-ons"]
    return [
        {"name": p, "sales": random.randint(200, 1500), "revenue": random.randint(5000, 50000)}
        for p in products
    ]

@app.get("/analytics/traffic")
def traffic():
    return {
        "channels": [
            {"name": "Organic Search", "value": 38},
            {"name": "Direct",         "value": 24},
            {"name": "Social Media",   "value": 18},
            {"name": "Referral",       "value": 12},
            {"name": "Email",          "value": 8},
        ]
    }

@app.get("/")
def root():
    return {"message": "Analytics API is running", "docs": "/docs"}

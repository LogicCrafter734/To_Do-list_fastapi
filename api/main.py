from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import auth, workouts, routines
from .database import Base, engine

app = FastAPI()

# Database tables create
Base.metadata.create_all(bind=engine)

# Middleware setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # <--- MUST BE HERE
        "http://127.0.0.1:3000"   # Good backup to have
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def health_check():
    return {'status': 'health check complete'}

app.include_router(auth.router)
app.include_router(workouts.router)
app.include_router(routines.router)
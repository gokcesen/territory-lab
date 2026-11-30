from fastapi import FastAPI

app = FastAPI(
    title="TerritoryLab API",
    description="Geospatial analytics API for retail networks.",
    version="0.1.0",
)


@app.get("/health", tags=["Health"])
def health_check() -> dict[str, str]:
    return {"status": "ok"}

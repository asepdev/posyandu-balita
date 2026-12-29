from sqlalchemy import text
from flask import Blueprint

from app.core.extensions import db
from app.utils.response import error_response, success_response

health_bp = Blueprint("health", __name__)


@health_bp.get("/health")
def health_check():
    try:
        result = db.session.execute(text("SELECT 1")).scalar()
        db_status = "connected" if result == 1 else "unknown"
    except Exception as exc:
        return error_response(
            message="Koneksi database gagal",
            status_code=503,
            errors={"database": str(exc)},
        )

    return success_response(
        data={
            "service": "posyandu-balita-api",
            "version": "v1",
            "status": "ok",
            "database": db_status,
        },
        message="Layanan API sehat dan terhubung ke database",
        status_code=200,
    )

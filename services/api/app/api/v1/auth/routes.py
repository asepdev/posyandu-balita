from flask import Blueprint, request

from app.schemas.auth import LoginRequestSchema
from app.utils.response import success_response

auth_bp = Blueprint("auth", __name__, url_prefix="/auth")
login_schema = LoginRequestSchema()


@auth_bp.post("/login")
def login_placeholder():
    payload = request.get_json(silent=True) or {}
    validated = login_schema.load(payload)
    return success_response(
        data={
            "status": "not_implemented_yet",
            "identifier": validated["identifier"],
            "note": "Autentikasi penuh dan Face Recognition akan diimplementasikan pada Fase 3.",
        },
        message="Validasi payload login berhasil (placeholder Fase 1)",
        status_code=200,
    )

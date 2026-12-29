from typing import Any, Optional
from flask import jsonify


def success_response(
    data: Any = None,
    message: str = "Permintaan berhasil diproses",
    status_code: int = 200,
    meta: Optional[dict] = None,
):
    payload: dict[str, Any] = {
        "success": True,
        "message": message,
        "data": data if data is not None else {},
    }
    if meta is not None:
        payload["meta"] = meta
    return jsonify(payload), status_code


def error_response(
    message: str = "Terjadi kesalahan pada server",
    status_code: int = 400,
    errors: Optional[Any] = None,
):
    payload: dict[str, Any] = {
        "success": False,
        "message": message,
    }
    if errors is not None:
        payload["errors"] = errors
    return jsonify(payload), status_code

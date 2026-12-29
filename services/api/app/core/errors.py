from flask import Flask
from marshmallow import ValidationError
from werkzeug.exceptions import HTTPException

from app.utils.response import error_response


def register_error_handlers(app: Flask) -> None:
    @app.errorhandler(ValidationError)
    def handle_validation_error(err: ValidationError):
        return error_response(
            message="Data permintaan tidak valid",
            status_code=422,
            errors=err.messages,
        )

    @app.errorhandler(HTTPException)
    def handle_http_exception(err: HTTPException):
        return error_response(
            message=err.description or err.name,
            status_code=err.code or 500,
        )

    @app.errorhandler(Exception)
    def handle_unexpected_exception(err: Exception):
        app.logger.exception("Unhandled exception: %s", err)
        return error_response(
            message="Terjadi kesalahan internal pada server",
            status_code=500,
        )

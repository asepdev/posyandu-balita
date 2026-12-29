from marshmallow import Schema, fields, validate


class LoginRequestSchema(Schema):
    identifier = fields.String(
        required=True,
        validate=validate.Length(min=3, max=120),
        error_messages={"required": "Email atau username wajib diisi"},
    )
    password = fields.String(
        required=True,
        validate=validate.Length(min=6, max=128),
        error_messages={"required": "Kata sandi wajib diisi"},
    )

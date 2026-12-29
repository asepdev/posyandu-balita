import os
from flask import Flask

from app.api.v1 import api_v1_bp
from app.core.config import config_map
from app.core.errors import register_error_handlers
from app.core.extensions import cors, db, migrate
from app import models  # noqa: F401 - register models for Flask-Migrate


def create_app(config_name: str | None = None) -> Flask:
    app = Flask(__name__)

    env_name = config_name or os.getenv("FLASK_ENV", "development")
    config_cls = config_map.get(env_name, config_map["development"])
    app.config.from_object(config_cls)

    db.init_app(app)
    migrate.init_app(app, db)
    cors.init_app(
        app,
        resources={r"/api/*": {"origins": app.config["CORS_ORIGINS"]}},
        supports_credentials=True,
    )

    app.register_blueprint(api_v1_bp)
    register_error_handlers(app)

    return app

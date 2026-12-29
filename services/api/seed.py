from app import create_app
from app.core.extensions import db
from app.models.role import Role

INITIAL_ROLES = [
    {"name": "admin", "description": "Administrator sistem Posyandu Balita"},
    {"name": "petugas_kesehatan", "description": "Tenaga kesehatan / bidan pemeriksa"},
    {"name": "kader", "description": "Kader posyandu pelaksana lapangan"},
]


def seed_roles() -> None:
    app = create_app()
    with app.app_context():
        created = 0
        for item in INITIAL_ROLES:
            exists = Role.query.filter_by(name=item["name"]).first()
            if not exists:
                db.session.add(Role(**item))
                created += 1
        db.session.commit()
        print(f"Seed selesai: {created} role baru ditambahkan (total: {Role.query.count()}).")


if __name__ == "__main__":
    seed_roles()

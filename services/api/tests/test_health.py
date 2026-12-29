from app import create_app


def test_health_endpoint():
    app = create_app("testing")
    client = app.test_client()

    response = client.get("/api/v1/health")
    assert response.status_code == 200
    body = response.get_json()
    assert body["success"] is True
    assert body["data"]["status"] == "ok"
    assert body["data"]["database"] == "connected"


def test_login_validation_error():
    app = create_app("testing")
    client = app.test_client()

    response = client.post("/api/v1/auth/login", json={})
    assert response.status_code == 422
    body = response.get_json()
    assert body["success"] is False
    assert "errors" in body

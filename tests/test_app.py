import pytest
from app import create_app


@pytest.fixture
def client():

    app = create_app()
    app.config["TESTING"] = True

    with app.test_client() as client:
        yield client


def test_home(client):

    response = client.get("/")

    assert response.status_code == 200
    assert response.json["status"] == "success"


def test_health(client):

    response = client.get("/health")

    assert response.status_code == 200
    assert response.json["status"] == "healthy"


def test_menu(client):

    response = client.get("/menu")

    assert response.status_code == 200
    assert "menu" in response.json
    assert len(response.json["menu"]) == 4


def test_menu_contains_pizza(client):

    response = client.get("/menu")

    food_names = [
        item["name"] for item in response.json["menu"]
    ]

    assert "Pizza" in food_names
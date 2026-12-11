
import pytest
from app import create_app


@pytest.fixture
def client():
    app = create_app()
    app.config["TESTING"] = True

    with app.test_client() as client:
        yield client


# Test Home Page
def test_home(client):
    response = client.get("/")

    assert response.status_code == 200
    assert b"Foodie" in response.data


# Test Health API
def test_health(client):
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json["status"] == "healthy"


# Test Menu API
def test_menu(client):
    response = client.get("/api/menu")

    assert response.status_code == 200
    assert "menu" in response.json


# Test Pizza in Menu
def test_menu_contains_pizza(client):
    response = client.get("/api/menu")

    food_names = [
        item["name"] for item in response.json["menu"]
    ]

    assert "Pizza" in food_names
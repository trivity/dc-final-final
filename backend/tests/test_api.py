import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

# Quote API tests
class TestQuotesAPI:
    def test_create_quote(self):
        response = requests.post(f"{BASE_URL}/api/quotes", json={
            "name": "TEST_John Doe",
            "phone": "0412345678",
            "suburb": "Bunbury",
            "service": "Installation",
            "message": "Test quote request"
        })
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "TEST_John Doe"
        assert data["phone"] == "0412345678"
        assert "id" in data
        print(f"Quote created: {data['id']}")

    def test_create_quote_without_message(self):
        response = requests.post(f"{BASE_URL}/api/quotes", json={
            "name": "TEST_Jane Doe",
            "phone": "0487654321",
            "suburb": "Margaret River",
            "service": "Repair"
        })
        assert response.status_code == 200
        data = response.json()
        assert data["message"] == ""

    def test_create_quote_missing_required(self):
        response = requests.post(f"{BASE_URL}/api/quotes", json={
            "name": "TEST_Missing"
        })
        assert response.status_code == 422

    def test_get_quotes(self):
        response = requests.get(f"{BASE_URL}/api/quotes")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"Total quotes: {len(data)}")


# Contact API tests
class TestContactAPI:
    def test_create_contact(self):
        response = requests.post(f"{BASE_URL}/api/contact", json={
            "name": "TEST_Contact User",
            "email": "test@example.com",
            "phone": "0412345678",
            "message": "Test contact message"
        })
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "TEST_Contact User"
        assert data["email"] == "test@example.com"
        assert "id" in data

    def test_create_contact_missing_required(self):
        response = requests.post(f"{BASE_URL}/api/contact", json={
            "name": "TEST_Incomplete"
        })
        assert response.status_code == 422

    def test_get_contacts(self):
        response = requests.get(f"{BASE_URL}/api/contact")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"Total contacts: {len(data)}")

    def test_api_root(self):
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200

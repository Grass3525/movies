import unittest
import uuid

import requests

from config import base


def register_user():
    """Registra un utente nuovo e ritorna l'header di autenticazione."""
    password = "mypass123Zx"
    response = requests.post(
        f"{base.api_url}/dj-rest-auth/registration/",
        json={
            "username": f"user_{uuid.uuid4().hex[:8]}",
            "password1": password,
            "password2": password,
        },
    )
    assert response.status_code == 201, response.text
    return {"Authorization": f"Token {response.json()['key']}"}


class NewVisitorTest(unittest.TestCase):

    def setUp(self):
        self.headers = register_user()

    def test_can_add_a_film_and_retrieve_it_later_then_delete(self):
        movie = {
            "title": "Lupin III",
            "subtitle": "Il castello di Cagliostro",
            "director": "Hayao Miyazaki",
            "description": "The Castle of Cagliostro follows gentleman thief Lupin III.",
        }

        post_response = requests.post(
            f"{base.api_url}/movies/", json=movie, headers=self.headers
        )
        self.assertEqual(201, post_response.status_code)
        pk = post_response.json()['id']

        get_response = requests.get(
            f"{base.api_url}/movies/", headers=self.headers
        )
        self.assertEqual(200, get_response.status_code)
        movie_list = get_response.json()
        for field in ("title", "director", "description"):
            self.assertIn(movie[field], [item[field] for item in movie_list])

        delete_response = requests.delete(
            f"{base.api_url}/movies/{pk}/", headers=self.headers
        )
        self.assertEqual(204, delete_response.status_code)

    def test_anonymous_cannot_access(self):
        response = requests.get(f"{base.api_url}/movies/")
        self.assertEqual(401, response.status_code)

    def test_only_owner_can_delete(self):
        movie = {"title": "T", "director": "D", "description": "X"}
        pk = requests.post(
            f"{base.api_url}/movies/", json=movie, headers=self.headers
        ).json()['id']

        other = register_user()
        response = requests.delete(
            f"{base.api_url}/movies/{pk}/", headers=other
        )
        self.assertEqual(403, response.status_code)

        requests.delete(f"{base.api_url}/movies/{pk}/", headers=self.headers)

    def test_normal_user_cannot_create_channel(self):
        response = requests.post(
            f"{base.api_url}/channels/", json={"name": "Nope"},
            headers=self.headers,
        )
        self.assertEqual(403, response.status_code)


if __name__ == '__main__':
    unittest.main()

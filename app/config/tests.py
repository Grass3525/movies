import unittest
import uuid

import requests

from .base import api_url


class AuthenticationTest(unittest.TestCase):

    def test_registration_and_login(self):
        username = f"user_{uuid.uuid4().hex[:8]}"
        password = "mypass123Zx"

        # Registrazione
        post_response = requests.post(
            f"{api_url}/dj-rest-auth/registration/",
            json={
                "username": username,
                "password1": password,
                "password2": password,
            },
        )
        self.assertEqual(post_response.status_code, 201)

        # Login
        post_response = requests.post(
            f"{api_url}/dj-rest-auth/login/",
            json={"username": username, "password": password},
        )
        self.assertEqual(post_response.status_code, 200)
        self.assertIn("key", post_response.json())


if __name__ == '__main__':
    unittest.main()

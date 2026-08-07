import requests

base_url = "http://localhost:5000"

print("Using guest login for API tests...")
login_res = requests.post(f"{base_url}/api/auth/guest-login", json={})

if login_res.status_code != 200:
    print(f"Guest login failed! Status: {login_res.status_code}, Body: {login_res.text}")
    exit(1)

token = login_res.json().get("access_token")
if not token:
    print(f"Guest login response missing access token: {login_res.text}")
    exit(1)

print(f"Token: {token[:30]}...")

headers = {
    "Authorization": f"Bearer {token}"
}

endpoints = [
    "/api/dashboard/",
    "/api/dashboard/charts",
    "/api/dashboard/notifications",
    "/api/dashboard/quick-actions",
    "/api/admin/dashboard",
    "/api/marketplace/products",
    "/api/ai/history"
]

for ep in endpoints:
    print(f"\nQuerying GET {ep}...")
    res = requests.get(f"{base_url}{ep}", headers=headers)
    print(f"Status Code: {res.status_code}")
    try:
        print(f"Response Body: {res.json()}")
    except:
        print(f"Response Text: {res.text}")

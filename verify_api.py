import requests
import sys

BASE_URL = "http://127.0.0.1:8000"

def test_get_question():
    try:
        print(f"Testing GET {BASE_URL}/question/0")
        resp = requests.get(f"{BASE_URL}/question/0")
        resp.raise_for_status()
        data = resp.json()
        print(f"Response: {data}")
        assert "question" in data
        assert data["question"] == "Please introduce yourself."
        print("[PASS] Get Question Passed")
    except Exception as e:
        print(f"[FAIL] Get Question Failed: {e}")
        sys.exit(1)

def test_submit_answer():
    try:
        print(f"\nTesting POST {BASE_URL}/answer")
        payload = {"answer": "I am a software engineer with experience in Python and React. I am confident in my skills."}
        resp = requests.post(f"{BASE_URL}/answer", json=payload)
        resp.raise_for_status()
        data = resp.json()
        print(f"Response: {data}")
        assert "grammar" in data
        assert "clarity" in data
        assert "confidence" in data
        assert "communication" in data
        print("[PASS] Submit Answer Passed")
    except Exception as e:
        print(f"[FAIL] Submit Answer Failed: {e}")
        sys.exit(1)

if __name__ == "__main__":
    test_get_question()
    test_submit_answer()

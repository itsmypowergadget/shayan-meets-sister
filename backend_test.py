import requests
import sys
import json
from datetime import datetime

class BabyShowerAPITester:
    def __init__(self, base_url="https://shayan-meets-sister.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Error: {response.text}")
                self.failed_tests.append({
                    "name": name,
                    "endpoint": endpoint,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "error": response.text
                })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "name": name,
                "endpoint": endpoint,
                "error": str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_rsvp_flow(self):
        """Test complete RSVP flow"""
        print("\n🎯 Testing RSVP Flow...")
        
        # Test GET RSVPs (should work even if empty)
        get_success, _ = self.run_test("Get RSVPs", "GET", "rsvp", 200)
        
        # Test POST RSVP
        rsvp_data = {
            "name": f"Test Guest {datetime.now().strftime('%H%M%S')}",
            "guests": 2,
            "dietary": "Vegetarian",
            "message": "Congratulations on your baby girl!"
        }
        post_success, response = self.run_test("Create RSVP", "POST", "rsvp", 201, rsvp_data)
        
        return get_success and post_success

    def test_wishes_flow(self):
        """Test complete Wishes flow"""
        print("\n💕 Testing Wishes Flow...")
        
        # Test GET wishes
        get_success, _ = self.run_test("Get Wishes", "GET", "wishes", 200)
        
        # Test POST wish
        wish_data = {
            "guest_name": f"Test Wisher {datetime.now().strftime('%H%M%S')}",
            "wish": "May she grow up healthy and happy!",
            "predicted_date": "2026-04-15",
            "suggested_name": "Emma"
        }
        post_success, response = self.run_test("Create Wish", "POST", "wishes", 201, wish_data)
        
        return get_success and post_success

    def test_blessings_flow(self):
        """Test complete Blessings flow"""
        print("\n🌍 Testing Global Blessings Flow...")
        
        # Test GET blessings
        get_success, _ = self.run_test("Get Blessings", "GET", "blessings", 200)
        
        # Test POST blessing
        blessing_data = {
            "name": f"Test Blesser {datetime.now().strftime('%H%M%S')}",
            "location": "Auckland, New Zealand",
            "message": "Sending love and blessings from afar!"
        }
        post_success, response = self.run_test("Create Blessing", "POST", "blessings", 201, blessing_data)
        
        return get_success and post_success

    def test_future_messages_flow(self):
        """Test Future Messages flow"""
        print("\n🔒 Testing Future Vault Flow...")
        
        # Test GET count
        count_success, _ = self.run_test("Get Future Messages Count", "GET", "future-messages/count", 200)
        
        # Test GET all messages
        get_success, _ = self.run_test("Get Future Messages", "GET", "future-messages", 200)
        
        # Test POST future message
        message_data = {
            "sender_name": f"Test Sender {datetime.now().strftime('%H%M%S')}",
            "message": "Dear little one, I hope you grow up to be amazing!",
            "relationship": "Family Friend"
        }
        post_success, response = self.run_test("Create Future Message", "POST", "future-messages", 201, message_data)
        
        return count_success and get_success and post_success

    def test_stats_endpoint(self):
        """Test stats endpoint"""
        print("\n📊 Testing Stats Endpoint...")
        success, response = self.run_test("Get Stats", "GET", "stats", 200)
        
        if success and response:
            print("   Stats data structure:")
            for key, value in response.items():
                print(f"   - {key}: {value}")
        
        return success

def main():
    print("🍼 Baby Shower API Testing Started")
    print("=" * 50)
    
    tester = BabyShowerAPITester()
    
    # Test all API endpoints
    results = {
        "root": tester.test_root_endpoint(),
        "rsvp": tester.test_rsvp_flow(),
        "wishes": tester.test_wishes_flow(),
        "blessings": tester.test_blessings_flow(),
        "future_messages": tester.test_future_messages_flow(),
        "stats": tester.test_stats_endpoint()
    }
    
    print(f"\n📊 FINAL RESULTS")
    print("=" * 50)
    print(f"Tests passed: {tester.tests_passed}/{tester.tests_run}")
    
    for test_type, passed in results.items():
        status = "✅" if passed else "❌"
        print(f"{status} {test_type.upper()}: {'PASSED' if passed else 'FAILED'}")
    
    if tester.failed_tests:
        print(f"\n❌ FAILED TESTS DETAILS:")
        for test in tester.failed_tests:
            print(f"   - {test['name']}: {test.get('error', 'Status code mismatch')}")
    
    success_rate = (tester.tests_passed / tester.tests_run) * 100 if tester.tests_run > 0 else 0
    print(f"\nSuccess Rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())
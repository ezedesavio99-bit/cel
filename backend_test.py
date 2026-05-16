"""
Backend API Testing for Nova iPhone Store
Tests all endpoints with comprehensive coverage
"""
import requests
import sys
from typing import Dict, Any, List

# Public endpoint from frontend/.env
BASE_URL = "https://nova-iphone-store.preview.emergentagent.com/api"

class TestResults:
    def __init__(self):
        self.total = 0
        self.passed = 0
        self.failed = 0
        self.errors = []
    
    def add_pass(self, test_name: str):
        self.total += 1
        self.passed += 1
        print(f"✅ PASS: {test_name}")
    
    def add_fail(self, test_name: str, reason: str):
        self.total += 1
        self.failed += 1
        error_msg = f"❌ FAIL: {test_name} - {reason}"
        print(error_msg)
        self.errors.append(error_msg)
    
    def summary(self):
        print("\n" + "="*70)
        print(f"TEST SUMMARY: {self.passed}/{self.total} passed")
        print("="*70)
        if self.errors:
            print("\nFailed Tests:")
            for err in self.errors:
                print(f"  {err}")
        return self.failed == 0


def test_health_endpoint(results: TestResults):
    """Test GET /api/ health endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/", timeout=10)
        if response.status_code == 200:
            data = response.json()
            if "message" in data and "status" in data:
                results.add_pass("Health endpoint returns message and status")
            else:
                results.add_fail("Health endpoint", f"Missing fields in response: {data}")
        else:
            results.add_fail("Health endpoint", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Health endpoint", str(e))


def test_products_list(results: TestResults):
    """Test GET /api/products returns 15 products"""
    try:
        response = requests.get(f"{BASE_URL}/products", timeout=10)
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list):
                if len(data) == 15:
                    results.add_pass(f"Products list returns 15 products (got {len(data)})")
                    # Check first product has all required fields
                    if data:
                        product = data[0]
                        required_fields = ['id', 'slug', 'model', 'capacity', 'color', 'condition', 
                                         'price_usd', 'availability', 'warranty_months', 'images']
                        missing = [f for f in required_fields if f not in product]
                        if not missing:
                            results.add_pass("Product has all required fields")
                        else:
                            results.add_fail("Product fields", f"Missing fields: {missing}")
                else:
                    results.add_fail("Products list count", f"Expected 15, got {len(data)}")
            else:
                results.add_fail("Products list", f"Response is not a list: {type(data)}")
        else:
            results.add_fail("Products list", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Products list", str(e))


def test_filter_model(results: TestResults):
    """Test model filter"""
    try:
        response = requests.get(f"{BASE_URL}/products", params={"model": "iPhone 15 Pro Max"}, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if all(p['model'] == "iPhone 15 Pro Max" for p in data):
                results.add_pass(f"Model filter works (found {len(data)} iPhone 15 Pro Max)")
            else:
                results.add_fail("Model filter", "Some products don't match filter")
        else:
            results.add_fail("Model filter", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Model filter", str(e))


def test_filter_capacity(results: TestResults):
    """Test capacity filter"""
    try:
        response = requests.get(f"{BASE_URL}/products", params={"capacity": "256GB"}, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if all(p['capacity'] == "256GB" for p in data):
                results.add_pass(f"Capacity filter works (found {len(data)} 256GB)")
            else:
                results.add_fail("Capacity filter", "Some products don't match filter")
        else:
            results.add_fail("Capacity filter", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Capacity filter", str(e))


def test_filter_condition(results: TestResults):
    """Test condition filter"""
    try:
        response = requests.get(f"{BASE_URL}/products", params={"condition": "Nuevo"}, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if all(p['condition'] == "Nuevo" for p in data):
                results.add_pass(f"Condition filter works (found {len(data)} Nuevo)")
            else:
                results.add_fail("Condition filter", "Some products don't match filter")
        else:
            results.add_fail("Condition filter", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Condition filter", str(e))


def test_filter_color(results: TestResults):
    """Test color filter"""
    try:
        response = requests.get(f"{BASE_URL}/products", params={"color": "Natural"}, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if all("Natural" in p['color'] for p in data):
                results.add_pass(f"Color filter works (found {len(data)} Natural)")
            else:
                results.add_fail("Color filter", "Some products don't match filter")
        else:
            results.add_fail("Color filter", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Color filter", str(e))


def test_filter_availability(results: TestResults):
    """Test availability filter"""
    try:
        response = requests.get(f"{BASE_URL}/products", params={"availability": "Disponible"}, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if all(p['availability'] == "Disponible" for p in data):
                results.add_pass(f"Availability filter works (found {len(data)} Disponible)")
            else:
                results.add_fail("Availability filter", "Some products don't match filter")
        else:
            results.add_fail("Availability filter", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Availability filter", str(e))


def test_filter_price_range(results: TestResults):
    """Test price range filters"""
    ranges = [
        ("under_500", lambda p: p < 500),
        ("500_800", lambda p: 500 <= p <= 800),
        ("800_1200", lambda p: 800 < p <= 1200),
        ("over_1200", lambda p: p > 1200),
    ]
    
    for range_id, check_fn in ranges:
        try:
            response = requests.get(f"{BASE_URL}/products", params={"price_range": range_id}, timeout=10)
            if response.status_code == 200:
                data = response.json()
                if all(check_fn(p['price_usd']) for p in data):
                    results.add_pass(f"Price range filter {range_id} works (found {len(data)})")
                else:
                    results.add_fail(f"Price range {range_id}", "Some products outside range")
            else:
                results.add_fail(f"Price range {range_id}", f"Status code {response.status_code}")
        except Exception as e:
            results.add_fail(f"Price range {range_id}", str(e))


def test_text_search(results: TestResults):
    """Test text search with ?q=Pro Max"""
    try:
        response = requests.get(f"{BASE_URL}/products", params={"q": "Pro Max"}, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if len(data) > 0:
                # Check if results contain "Pro Max" in model or other fields
                has_match = any("Pro Max" in p.get('model', '') for p in data)
                if has_match:
                    results.add_pass(f"Text search works (found {len(data)} results for 'Pro Max')")
                else:
                    results.add_fail("Text search", "No matching products found")
            else:
                results.add_fail("Text search", "No results returned")
        else:
            results.add_fail("Text search", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Text search", str(e))


def test_sort_price_asc(results: TestResults):
    """Test sort by price ascending"""
    try:
        response = requests.get(f"{BASE_URL}/products", params={"sort": "price_asc"}, timeout=10)
        if response.status_code == 200:
            data = response.json()
            prices = [p['price_usd'] for p in data]
            if prices == sorted(prices):
                results.add_pass("Sort price_asc works")
            else:
                results.add_fail("Sort price_asc", "Prices not in ascending order")
        else:
            results.add_fail("Sort price_asc", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Sort price_asc", str(e))


def test_sort_price_desc(results: TestResults):
    """Test sort by price descending"""
    try:
        response = requests.get(f"{BASE_URL}/products", params={"sort": "price_desc"}, timeout=10)
        if response.status_code == 200:
            data = response.json()
            prices = [p['price_usd'] for p in data]
            if prices == sorted(prices, reverse=True):
                results.add_pass("Sort price_desc works")
            else:
                results.add_fail("Sort price_desc", "Prices not in descending order")
        else:
            results.add_fail("Sort price_desc", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Sort price_desc", str(e))


def test_featured_products(results: TestResults):
    """Test featured products filter"""
    try:
        response = requests.get(f"{BASE_URL}/products", params={"featured": "true"}, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if all(p.get('featured', False) for p in data):
                results.add_pass(f"Featured filter works (found {len(data)} featured)")
            else:
                results.add_fail("Featured filter", "Some products not featured")
        else:
            results.add_fail("Featured filter", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Featured filter", str(e))


def test_filter_options(results: TestResults):
    """Test GET /api/products/filters"""
    try:
        response = requests.get(f"{BASE_URL}/products/filters", timeout=10)
        if response.status_code == 200:
            data = response.json()
            required_keys = ['models', 'capacities', 'conditions', 'colors', 'availabilities', 'price_ranges']
            missing = [k for k in required_keys if k not in data]
            if not missing:
                results.add_pass("Filter options endpoint returns all required keys")
            else:
                results.add_fail("Filter options", f"Missing keys: {missing}")
        else:
            results.add_fail("Filter options", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Filter options", str(e))


def test_product_detail_valid(results: TestResults):
    """Test GET /api/products/:slug with valid slug"""
    try:
        # Use a known slug from seed data
        slug = "iphone-16-pro-max-256gb-natural-titanium"
        response = requests.get(f"{BASE_URL}/products/{slug}", timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data.get('slug') == slug:
                results.add_pass("Product detail returns correct product")
            else:
                results.add_fail("Product detail", f"Wrong slug returned: {data.get('slug')}")
        else:
            results.add_fail("Product detail valid", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Product detail valid", str(e))


def test_product_detail_invalid(results: TestResults):
    """Test GET /api/products/:slug with invalid slug returns 404"""
    try:
        slug = "invalid-slug-does-not-exist"
        response = requests.get(f"{BASE_URL}/products/{slug}", timeout=10)
        if response.status_code == 404:
            results.add_pass("Product detail returns 404 for invalid slug")
        else:
            results.add_fail("Product detail invalid", f"Expected 404, got {response.status_code}")
    except Exception as e:
        results.add_fail("Product detail invalid", str(e))


def test_related_products(results: TestResults):
    """Test GET /api/products/:slug/related"""
    try:
        slug = "iphone-16-pro-max-256gb-natural-titanium"
        response = requests.get(f"{BASE_URL}/products/{slug}/related", timeout=10)
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list) and len(data) > 0:
                # Check that the original product is not in related
                if not any(p.get('slug') == slug for p in data):
                    results.add_pass(f"Related products works (found {len(data)})")
                else:
                    results.add_fail("Related products", "Original product in related list")
            else:
                results.add_pass("Related products endpoint works (empty list ok)")
        else:
            results.add_fail("Related products", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Related products", str(e))


def test_comparison(results: TestResults):
    """Test GET /api/comparison returns 5 models"""
    try:
        response = requests.get(f"{BASE_URL}/comparison", timeout=10)
        if response.status_code == 200:
            data = response.json()
            if 'models' in data and isinstance(data['models'], list):
                if len(data['models']) == 5:
                    results.add_pass(f"Comparison returns 5 models")
                    # Check first model has required fields
                    if data['models']:
                        model = data['models'][0]
                        required = ['model', 'chip', 'pantalla', 'camara', 'bateria', 
                                  'capacidades', 'precio_desde', 'recomendado_para']
                        missing = [f for f in required if f not in model]
                        if not missing:
                            results.add_pass("Comparison model has all required fields")
                        else:
                            results.add_fail("Comparison fields", f"Missing: {missing}")
                else:
                    results.add_fail("Comparison count", f"Expected 5, got {len(data['models'])}")
            else:
                results.add_fail("Comparison", "Response missing 'models' array")
        else:
            results.add_fail("Comparison", f"Status code {response.status_code}")
    except Exception as e:
        results.add_fail("Comparison", str(e))


def main():
    print("="*70)
    print("NOVA IPHONE STORE - BACKEND API TESTS")
    print(f"Testing: {BASE_URL}")
    print("="*70 + "\n")
    
    results = TestResults()
    
    # Run all tests
    test_health_endpoint(results)
    test_products_list(results)
    test_filter_model(results)
    test_filter_capacity(results)
    test_filter_condition(results)
    test_filter_color(results)
    test_filter_availability(results)
    test_filter_price_range(results)
    test_text_search(results)
    test_sort_price_asc(results)
    test_sort_price_desc(results)
    test_featured_products(results)
    test_filter_options(results)
    test_product_detail_valid(results)
    test_product_detail_invalid(results)
    test_related_products(results)
    test_comparison(results)
    
    # Print summary
    success = results.summary()
    
    return 0 if success else 1


if __name__ == "__main__":
    sys.exit(main())

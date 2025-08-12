from django.test import TestCase
from .models import Medicine

class MedicineModelTest(TestCase):
    def setUp(self):
        Medicine.objects.create(name="Test Medicine", description="Test Description", price=10.99, stock=100)

    def test_medicine_creation(self):
        medicine = Medicine.objects.get(name="Test Medicine")
        self.assertEqual(medicine.description, "Test Description")
        self.assertEqual(medicine.price, 10.99)
        self.assertEqual(medicine.stock, 100)

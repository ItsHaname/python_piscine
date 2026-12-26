#!/usr/bin/env python3
class Plant:
    name: str
    height_cm: float
    age_days: int
    def show(self):
        print(f"{self.name}:, {round(self.height_cm,1)}cm, {self.age_days} days old")
    def grow(self):
        self.height_cm += 0.8
    def age(self):
        self.age_days += 1
    def __init__(self,name,height_cm,age_days):
        print("Created:", end=" ")
        self.name =name
        self.height_cm = height_cm
        self.age_days = age_days
        self.show()

if __name__ == "__main__":
    print("=== Plant Factory Output ===")
    objet1 = Plant("Rose", 25.0, 30)
    objet2 = Plant("Oak", 200.0, 365)
    objet3 = Plant("Cactus", 5.0, 90)
    objet4 = Plant("Sunflower", 80.0, 45)
    objet5 = Plant("Fern", 15.0, 120)

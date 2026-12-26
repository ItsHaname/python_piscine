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

if __name__ == "__main__":
    print("=== Garden Plant Growth ===")

    objet = Plant()
    objet.name = "Rose"
    objet.height_cm = 25.0
    debut = objet.height_cm
    objet.age_days = 30
    Plant.show(objet)
    i = 1
    while i <= 7:
        print(f"=== Day {i} ===")
        Plant.grow(objet)
        Plant.age(objet)
        Plant.show(objet)
        i += 1
    print(f"Growth this week:{round(objet.height_cm - debut,1)}cm")






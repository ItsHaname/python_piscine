#!/usr/bin/env python3

class Plant:
    name: str
    height_cm: float
    age_days: int
    def show(self):
        print(f"{self.name}:, {self.height_cm}cm, {self.age_days} days old")

if __name__ == "__main__":
    print("=== Garden Plant Registry ===")

    objet = Plant()
    objet.name = "Rose"
    objet.height_cm = 25
    objet.age_days = 30
    Plant.show(objet)

    objet1 = Plant()
    objet1.name ="Sunflower"
    objet1.height_cm = 80
    objet1.age_days = 45
    objet1.show()

    objet2 = Plant()
    objet2.name = "Cactus"
    objet2.height_cm = 15
    objet2.age_days = 120
    objet2.show()



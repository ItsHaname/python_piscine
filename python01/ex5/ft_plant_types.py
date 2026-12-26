#!/usr/bin/env python3

class Plant:
    #les attribut
    _age_days : int
    name : str
    height_cm : float
    #le constricteur
    def __init__(self, name: str, height_cm: float, age_days: int) -> None:
        self.name = name
        self._height_cm = height_cm
        self._age_days = age_days
        if height_cm < 0:
            print(f"{name}: Error, height can't be negative")
            self._height_cm = 0.0
        if age_days < 0:
            print(f"{name}: Error, age can't be negative")
            self._age_days = 0
    #les methods
    def show(self) -> None:
        print(f"{self.name}: {round(self._height_cm, 1)}cm, "
              f"{self._age_days} days old")

    def grow(self) -> None:
        self._height_cm += 0.8

    def age(self) -> None:
        self._age_days += 1
    #setters
    def set_height(self, height: float) -> None:
        if height >= 0:
            self._height_cm = height
            print(f"Height updated: {height}cm")
        else:
            print(f"{self.name}: Error, height can't be negative")
            print("Height update rejected")

    def set_age(self, age: int) -> None:
        if age >= 0:
            self._age_days = age
            print(f"Age updated: {age} days")
        else:
            print(f"{self.name}: Error, age can't be negative")
            print("Age update rejected")
    #getters
    def get_height(self) -> float:
        return self._height_cm

    def get_age(self) -> int:
        return self._age_days
#fin de la class Plant
class Flower(Plant):
    #attribut
    _color: str
    _bloom: bool
    #constricteur
    def __init__(self,name,height_cm,age_days,color):
        super().__init__(name,height_cm,age_days)
        self._color = color
        self._bloom = False
    #methods
    def bloom(self):
        self._bloom = True
    #@Override
    def show(self):
        super().show()
        print(f"Color:{self._color}")
        if self._bloom == True:
            print(f"{self.name} is blooming beautifully!")
        else:
            print(f"{self.name} has not bloomed yet")
#fin de la class Flower
class Tree(Plant):
    _trunk_diamete: float
    def __init__(self,name,height_cm,age_days,trunk_diamete):
        super().__init__(name,height_cm,age_days)
        self._trunk_diamete = trunk_diamete
    def produce_shade(self):
        print(f"{self.name} now produce a shade of {round(self._height_cm,1)}cm and {self._trunk_diamete} cm wide")
    #@Override
    def show(self):
        super().show()
        print(f"Trunk diamete:{self._trunk_diamete}")

class Vegetable(Plant):
    _harvest_season: str
    _nutritional_value: float
    def __init__(self,name,height_cm,age_days,harvest_season):
        super().__init__(name,height_cm,age_days)
        self._harvest_season = harvest_season
        self._nutritional_value = 0.0
    #@Override
    def grow(self):
        super().grow()
        self._nutritional_value += 0.5
    def age(self):
        self._nutritional_value += 0.8
    def show(self):
        super().show()
        print(f"Harvest season: {self._harvest_season}")
        print(f"Nutritional value: {round(self._nutritional_value,1)}")

if __name__ == "__main__":
     print("=== Garden Plant Types ===")
     print("=== Flower")
     rose = Flower("Rose", 15.0, 10, "red")
     rose.show()
     print("[asking the rose to bloom]")
     rose.bloom()
     rose.show()

     print("=== Tree")
     oak = Tree("Oak",200.0,365,5.0)
     oak.show()
     print("[asking the oak to produce shade]")
     oak.produce_shade()
     print("=== Vegetable")
     tomato = Vegetable("Tomato", 5.0, 10, "April")
     tomato.show()
     print("[make tomato grow and age for 20 days]")
     for i in range (20):
        tomato.grow()
        tomato.age()
     tomato.show()






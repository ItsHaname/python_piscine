#!/usr/bin/env python3


class Plant:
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
        print("Plant created:", end=" ")
        self.show()

    def show(self) -> None:
        print(f"{self.name}: {round(self._height_cm, 1)}cm, "
              f"{self._age_days} days old")

    def grow(self) -> None:
        self._height_cm += 0.8

    def age(self) -> None:
        self._age_days += 1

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

    def get_height(self) -> float:
        return self._height_cm

    def get_age(self) -> int:
        return self._age_days


if __name__ == "__main__":
    print("=== Garden Security System ===")
    objet = Plant("Rose", 15.0, 10)
    print()
    objet.set_height(25.0)
    objet.set_age(30)
    print()
    objet.set_height(-5.0)
    objet.set_age(-1)
    print()
    print("Current state:", end=" ")
    objet.show()

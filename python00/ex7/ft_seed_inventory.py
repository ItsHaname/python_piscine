def ft_seed_inventory(seed_type: str, quantity: int, unit: str) -> None:
    #name = str.capitalize(seed_type)
    name = seed_type.capitalize()
    if unit == "packets":
        print(f"{name} seeds: {quantity} packets available")
    elif unit == "grams":
        print(f"{name} seeds: {quantity} grams total")
    elif unit == "area":
        print(f"{name} seeds: covers {quantity} square meters")
    else:
        print("Unknown unit type")
ft_seed_inventory("tomato",15,"packets")

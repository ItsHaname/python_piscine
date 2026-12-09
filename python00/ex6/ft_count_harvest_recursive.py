def     helper(day:int, sum:int):
    if (day > sum):
        return
    print(f"Day {day}")
    helper(day + 1,sum)

def ft_count_harvest_recursive():
    day = int(input("Days until harvest:"))
    helper(1,day)
    print("Harvest time!")
ft_count_harvest_recursive()

#include <iostream>

int main() {
    int age, student;
    if (!(std::cin >> age >> student)) return 1;

    if (age < 0 || (student != 0 && student != 1)) std::cout << "Некорректные данные";
    else if (age >= 65 || (student == 1 && age < 25)) std::cout << "скидка положена";
    else std::cout << "скидки нет";
    std::cout << '\n';
}

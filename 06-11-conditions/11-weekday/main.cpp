#include <iostream>

int main() {
    int day;
    if (!(std::cin >> day)) return 1;

    switch (day) {
        case 1: case 2: case 3: case 4: case 5: std::cout << "рабочий"; break;
        case 6: case 7: std::cout << "выходной"; break;
        default: std::cout << "Недопустимый день";
    }
    std::cout << '\n';
}

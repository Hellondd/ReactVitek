#include <iostream>

int main() {
    int month;
    if (!(std::cin >> month)) return 1;

    switch (month) {
        case 1: std::cout << "январь"; break;
        case 2: std::cout << "февраль"; break;
        case 3: std::cout << "март"; break;
        case 4: std::cout << "апрель"; break;
        case 5: std::cout << "май"; break;
        case 6: std::cout << "июнь"; break;
        case 7: std::cout << "июль"; break;
        case 8: std::cout << "август"; break;
        case 9: std::cout << "сентябрь"; break;
        case 10: std::cout << "октябрь"; break;
        case 11: std::cout << "ноябрь"; break;
        case 12: std::cout << "декабрь"; break;
        default: std::cout << "Недопустимый месяц";
    }
    std::cout << '\n';
}

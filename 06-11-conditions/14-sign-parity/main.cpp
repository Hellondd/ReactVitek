#include <iostream>

int main() {
    int n;
    if (!(std::cin >> n)) return 1;

    if (n == 0) std::cout << "ноль";
    else std::cout << (n > 0
        ? (n % 2 == 0 ? "положительное чётное" : "положительное нечётное")
        : (n % 2 == 0 ? "отрицательное чётное" : "отрицательное нечётное"));
    std::cout << '\n';
}

#include <iostream>

int main() {
    int n;
    if (!(std::cin >> n)) return 1;

    if (n > 0) std::cout << "положительное";
    else if (n < 0) std::cout << "отрицательное";
    else std::cout << "ноль";
    std::cout << '\n';
}

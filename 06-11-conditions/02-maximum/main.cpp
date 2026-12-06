#include <iostream>

int main() {
    double a, b;
    if (!(std::cin >> a >> b)) return 1;

    std::cout << (a > b ? a : b) << '\n';
    if (a > b) std::cout << a;
    else std::cout << b;
    std::cout << '\n';
}

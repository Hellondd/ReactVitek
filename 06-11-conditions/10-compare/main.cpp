#include <iostream>
#include <cmath>

int main() {
    double a, b;
    if (!(std::cin >> a >> b)) return 1;

    if (std::fabs(a - b) < 1e-9) std::cout << "равны";
    else std::cout << (a > b ? "первое больше" : "второе больше");
    std::cout << '\n';
}

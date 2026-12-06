#include <iostream>

int main() {
    int x;
    unsigned int y;
    if (!(std::cin >> x >> y)) return 1;

    // При x = -1 и y = 1 обычное сравнение преобразует -1 в UINT_MAX.
    // В long long на нашей платформе представимы все значения int и unsigned int.
    std::cout << std::boolalpha << (static_cast<long long>(x) < static_cast<long long>(y)) << '\n';
    std::cout << (x < y);
    std::cout << '\n';
}

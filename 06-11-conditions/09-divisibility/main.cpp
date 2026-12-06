#include <iostream>

int main() {
    int a, b;
    if (!(std::cin >> a >> b)) return 1;

    // Расширение защищает также случай INT_MIN % -1.
    bool divisible = b != 0 && static_cast<long long>(a) % b == 0;
    std::cout << (divisible ? "делится" : "не делится");
    std::cout << '\n';
}

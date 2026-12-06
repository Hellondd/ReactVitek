#include <iostream>

int main() {
    int n;
    if (!(std::cin >> n)) return 1;

    if (n % 2 == 0) std::cout << "чётное";
    else std::cout << "нечётное";
    std::cout << '\n';
}

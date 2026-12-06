#include <iostream>

int main() {
    double a, b, c;
    if (!(std::cin >> a >> b >> c)) return 1;

    double largest;
    if (a > b) {
        if (a > c) largest = a;
        else largest = c;
    } else {
        if (b > c) largest = b;
        else largest = c;
    }
    std::cout << largest << '\n';
    std::cout << (a > b ? (a > c ? a : c) : (b > c ? b : c));
    std::cout << '\n';
}

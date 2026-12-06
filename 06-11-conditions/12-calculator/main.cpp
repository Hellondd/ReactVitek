#include <iostream>
#include <cmath>

int main() {
    char op;
    double a, b;
    if (!(std::cin >> op >> a >> b)) return 1;

    switch (op) {
        case '+': std::cout << a + b; break;
        case '-': std::cout << a - b; break;
        case '*': std::cout << a * b; break;
        case '/':
            if (std::fabs(b) < 1e-9) std::cout << "Деление на ноль";
            else std::cout << a / b;
            break;
        default: std::cout << "Неизвестная операция";
    }
    std::cout << '\n';
}

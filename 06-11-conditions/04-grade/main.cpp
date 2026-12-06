#include <iostream>

int main() {
    int score;
    if (!(std::cin >> score)) return 1;

    if (score < 0 || score > 100) std::cout << "Баллы вне диапазона";
    else if (score >= 90) std::cout << 'A';
    else if (score >= 80) std::cout << 'B';
    else if (score >= 70) std::cout << 'C';
    else if (score >= 60) std::cout << 'D';
    else std::cout << 'F';
    std::cout << '\n';
}

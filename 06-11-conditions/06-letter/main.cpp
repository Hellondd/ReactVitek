#include <iostream>

int main() {
    char ch;
    if (!(std::cin >> ch)) return 1;

    switch (ch) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
        case 'A': case 'E': case 'I': case 'O': case 'U':
            std::cout << "гласная";
            break;
        default:
            if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) std::cout << "согласная";
            else std::cout << "не буква";
    }
    std::cout << '\n';
}

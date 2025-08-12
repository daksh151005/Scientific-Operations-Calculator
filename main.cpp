#include <iostream>
#include <string>
#include "ScientificCalculator.h"

int main()
{
    ScientificCalculator calculator;
    std::string expression;

    std::cout << "=== Scientific Operations Calculator ===" << std::endl;
    std::cout << "Enter mathematical expressions in infix notation" << std::endl;
    std::cout << "Supported operations: +, -, *, /, %, sin, cos, tan, log, ln, sqrt, pow" << std::endl;
    std::cout << "Type 'exit' to quit" << std::endl;
    std::cout << "----------------------------------------" << std::endl;

    while (true)
    {
        std::cout << "Enter expression: ";
        std::getline(std::cin, expression);

        if (expression == "exit")
        {
            break;
        }

        try
        {
            double result = calculator.evaluate(expression);
            std::cout << "Result: " << result << std::endl;
        }
        catch (const CalculatorException &e)
        {
            std::cout << "Error: " << e.what() << std::endl;
        }
    }

    std::cout << "Thank you for using Scientific Operations Calculator!" << std::endl;
    return 0;
}

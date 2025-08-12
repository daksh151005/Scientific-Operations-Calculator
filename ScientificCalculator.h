#ifndef SCIENTIFIC_CALCULATOR_H
#define SCIENTIFIC_CALCULATOR_H

#include <string>
#include <stack>
#include <cmath>
#include <sstream>
#include <stdexcept>

class CalculatorException : public std::exception
{
private:
    std::string message;

public:
    explicit CalculatorException(const std::string &msg) : message(msg) {}
    const char *what() const noexcept override { return message.c_str(); }
};

class ScientificCalculator
{
private:
    struct Token
    {
        enum Type
        {
            NUMBER,
            OPERATOR,
            FUNCTION,
            LEFT_PAREN,
            RIGHT_PAREN
        };
        Type type;
        std::string value;
        int precedence;

        Token(Type t, const std::string &v, int p = 0) : type(t), value(v), precedence(p) {}
    };

    std::vector<Token> tokenize(const std::string &expression);
    std::vector<Token> infixToPostfix(const std::vector<Token> &tokens);
    double evaluatePostfix(const std::vector<Token> &postfix);
    bool isOperator(const std::string &token);
    bool isFunction(const std::string &token);
    int getPrecedence(const std::string &op);
    double applyOperation(double a, double b, const std::string &op);
    double applyFunction(const std::string &func, double value);

public:
    ScientificCalculator();
    ~ScientificCalculator();

    double evaluate(const std::string &expression);

    double sine(double angle);
    double cosine(double angle);
    double tangent(double angle);
    double logarithm(double value);
    double naturalLog(double value);
    double squareRoot(double value);
    double power(double base, double exponent);
    double cubeRoot(double value);
    double factorial(int n);
};

#endif

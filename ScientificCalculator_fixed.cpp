#include "ScientificCalculator.h"
#include <algorithm>
#include <cctype>

ScientificCalculator::ScientificCalculator() {}

ScientificCalculator::~ScientificCalculator() {}

std::vector<ScientificCalculator::Token> ScientificCalculator::tokenize(const std::string &expression)
{
    std::vector<Token> tokens;
    std::string current;

    for (size_t i = 0; i < expression.length(); ++i)
    {
        char c = expression[i];

        if (std::isspace(c))
        {
            continue;
        }

        if (std::isdigit(c) || c == '.')
        {
            current += c;
            while (i + 1 < expression.length() && (std::isdigit(expression[i + 1]) || expression[i + 1] == '.'))
            {
                current += expression[++i];
            }
            tokens.emplace_back(Token::NUMBER, current);
            current.clear();
        }
        else if (std::isalpha(c))
        {
            current += c;
            while (i + 1 < expression.length() && std::isalpha(expression[i + 1]))
            {
                current += expression[++i];
            }

            if (isFunction(current))
            {
                tokens.emplace_back(Token::FUNCTION, current);
            }
            else
            {
                throw CalculatorException("Unknown function: " + current);
            }
            current.clear();
        }
        else
        {
            std::string op(1, c);
            if (isOperator(op))
            {
                tokens.emplace_back(Token::OPERATOR, op, getPrecedence(op));
            }
            else if (c == '(')
            {
                tokens.emplace_back(Token::LEFT_PAREN, "(");
            }
            else if (c == ')')
            {
                tokens.emplace_back(Token::RIGHT_PAREN, ")");
            }
            else
            {
                throw CalculatorException("Invalid character: " + op);
            }
        }
    }

    return tokens;
}

std::vector<ScientificCalculator::Token> ScientificCalculator::infixToPostfix(const std::vector<Token> &tokens)
{
    std::vector<Token> output;
    std::stack<Token> operators;

    for (const Token &token : tokens)
    {
        switch (token.type)
        {
        case Token::NUMBER:
            output.push_back(token);
            break;

        case Token::FUNCTION:
            operators.push(token);
            break;

        case Token::OPERATOR:
            while (!operators.empty() && operators.top().type == Token::OPERATOR &&
                   operators.top().precedence >= token.precedence)
            {
                output.push_back(operators.top());
                operators.pop();
            }
            operators.push(token);
            break;

        case Token::LEFT_PAREN:
            operators.push(token);
            break;

        case Token::RIGHT_PAREN:
            while (!operators.empty() && operators.top().type != Token::LEFT_PAREN)
            {
                output.push_back(operators.top());
                operators.pop();
            }
            if (operators.empty())
            {
                throw CalculatorException("Mismatched parentheses");
            }
            operators.pop(); // Remove left parenthesis

            // Handle function calls
            if (!operators.empty() && operators.top().type == Token::FUNCTION)
            {
                output.push_back(operators.top());
                operators.pop();
            }
            break;
        }
    }

    while (!operators.empty())
    {
        if (operators.top().type == Token::LEFT_PAREN)
        {
            throw CalculatorException("Mismatched parentheses");
        }
        output.push_back(operators.top());
        operators.pop();
    }

    return output;
}

double ScientificCalculator::evaluatePostfix(const std::vector<Token> &postfix)
{
    std::stack<double> values;

    for (const Token &token : postfix)
    {
        if (token.type == Token::NUMBER)
        {
            values.push(std::stod(token.value));
        }
        else if (token.type == Token::FUNCTION)
        {
            if (values.empty())
            {
                throw CalculatorException("Insufficient operands for function: " + token.value);
            }
            double val = values.top();
        }
    }
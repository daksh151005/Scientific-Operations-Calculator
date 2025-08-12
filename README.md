# Scientific Operations Calculator

A comprehensive C++ calculator that performs both basic arithmetic and scientific operations using object-oriented programming principles.

## Features

### Basic Operations
- **Addition** (`+`): `5 + 3`
- **Subtraction** (`-`): `10 - 4`
- **Multiplication** (`*`): `6 * 7`
- **Division** (`/`): `15 / 3`
- **Modulo** (`%`): `17 % 5`
- **Power** (`^`): `2 ^ 3`

### Scientific Operations
- **Sine** (`sin`): `sin(30)` - calculates sine in degrees
- **Cosine** (`cos`): `cos(45)` - calculates cosine in degrees
- **Tangent** (`tan`): `tan(60)` - calculates tangent in degrees
- **Logarithm** (`log`): `log(100)` - base 10 logarithm
- **Natural Logarithm** (`ln`): `ln(2.718)` - natural logarithm
- **Square Root** (`sqrt`): `sqrt(16)` - square root

### Advanced Features
- **Infix notation support**: Enter expressions naturally like `3 + 4 * 2`
- **Parentheses support**: `(3 + 4) * 2`
- **Function composition**: `sin(30) + cos(45)`
- **Error handling**: Comprehensive exception handling for invalid inputs
- **Keyboard input**: Interactive command-line interface

## Building the Calculator

### Prerequisites
- C++11 compatible compiler (GCC, Clang, or MSVC)
- Make utility (for using Makefile)

### Build Instructions

1. **Using Make** (Recommended):
   ```bash
   make
   ```

2. **Manual compilation**:
   ```bash
   g++ -std=c++11 -Wall -Wextra -g main.cpp ScientificCalculator.cpp -o calculator -lm
   ```

3. **Debug build**:
   ```bash
   make debug
   ```

4. **Release build**:
   ```bash
   make release
   ```

## Usage

### Running the Calculator
```bash
./calculator
```

### Example Usage
```
=== Scientific Operations Calculator ===
Enter mathematical expressions in infix notation
Supported operations: +, -, *, /, %, sin, cos, tan, log, ln, sqrt, pow
Type 'exit' to quit
----------------------------------------
Enter expression: 5 + 3 * 2
Result: 11
Enter expression: sin(30) + cos(60)
Result: 1
Enter expression: sqrt(16) + log(100)
Result: 6
Enter expression: 2 ^ 3 + 1
Result: 9
Enter expression: (5 + 3) * 2
Result: 16
Enter expression: exit
Thank you for using Scientific Operations Calculator!
```

### Error Handling Examples
```
Enter expression: 5 / 0
Error: Division by zero
Enter expression: sqrt(-1)
Error: Square root of negative number
Enter expression: log(0)
Error: Logarithm undefined for non-positive values
Enter expression: tan(90)
Error: Tangent undefined for this angle
```

## Project Structure

```
Scientific Operations Calculator/
├── main.cpp                 # Main program entry point
├── ScientificCalculator.h   # Header file with class declarations
├── ScientificCalculator.cpp # Implementation of calculator methods
├── Makefile                # Build configuration
└── README.md              # This file
```

## Technical Details

### Architecture
- **Object-Oriented Design**: Uses C++ classes for encapsulation
- **Exception Handling**: Custom exception classes for error management
- **Shunting Yard Algorithm**: For infix to postfix conversion
- **Stack-based Evaluation**: Efficient postfix expression evaluation

### Key Classes
- **ScientificCalculator**: Main calculator class with all operations
- **CalculatorException**: Custom exception class for error handling

### Dependencies
- Standard C++ Library
- Math library (`-lm` flag for linking)

## Contributing
Feel free to extend the calculator with additional scientific operations or improve the user interface.

## License
This project is provided as-is for educational purposes.

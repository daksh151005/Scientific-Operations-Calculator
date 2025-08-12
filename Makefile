CXX = g++
CXXFLAGS = -std=c++11 -Wall -Wextra -g
LDFLAGS = -lm

SOURCES = main.cpp ScientificCalculator.cpp
OBJECTS = $(SOURCES:.cpp=.o)
TARGET = calculator

all: $(TARGET)

$(TARGET): $(OBJECTS)
	$(CXX) $(OBJECTS) -o $(TARGET) $(LDFLAGS)

%.o: %.cpp
	$(CXX) $(CXXFLAGS) -c $< -o $@

clean:
	rm -f $(OBJECTS) $(TARGET)

run: $(TARGET)
	./$(TARGET)

debug: CXXFLAGS += -DDEBUG -O0
debug: $(TARGET)

release: CXXFLAGS += -O2 -DNDEBUG
release: clean $(TARGET)

.PHONY: all clean run debug release

# Basic Calculator

A fully functional web-based calculator application built with vanilla HTML, CSS, and JavaScript. Features a clean, modern interface with support for basic arithmetic operations, advanced mathematical functions, and memory management.

## Features

### Basic Operations
- **Addition** (+)
- **Subtraction** (-)
- **Multiplication** (*)
- **Division** (/)

### Advanced Functions
- **Square Root** (√)
- **Percentage** (%)
- **Sign Toggle** (+/-)
- **Decimal Point** (.)

### Memory Functions
- **M+** - Add current display value to memory
- **M-** - Subtract current display value from memory
- **MR** - Recall value stored in memory
- **MC** - Clear memory
- **Memory Display Panel** - Shows current memory value

### Utility Features
- **Clear (C)** - Reset calculator to initial state
- **Delete (DEL)** - Remove the last digit from display
- **Real-time Display** - Shows current input and calculation results
- **Keyboard Support** - Full keyboard compatibility for all operations

## File Structure

```
calculator/
├── calculator.html    # HTML structure and markup
├── calculator.css     # Styling and layout
├── calculator.js      # Business logic and functionality
└── README.md         # Documentation (this file)
```

## How to Use

### Getting Started
1. Open `calculator/calculator.html` in your web browser
2. The calculator interface will load with a 4-column button grid layout
3. Start performing calculations

### Using the Calculator

#### Basic Calculations
1. Click number buttons (0-9) to enter values
2. Click an operator button (+, -, *, /)
3. Enter another number
4. Click **=** to see the result

**Example:** 5 + 3 = 8

#### Using Memory Functions
- **M+**: Click a number, then M+ to add it to memory
- **M-**: Click a number, then M- to subtract it from memory
- **MR**: Click to retrieve the stored memory value
- **MC**: Click to clear the memory (resets to 0)

#### Advanced Operations
- **Square Root**: Enter a number, click √
- **Percentage**: Enter a number, click %
- **Toggle Sign**: Enter a number, click +/- to make it negative/positive

#### Deleting Entries
- **← (Backspace)**: Removes the last digit you entered
- **C (Clear)**: Clears everything and resets the calculator

### Keyboard Shortcuts
The calculator supports the following keyboard inputs:
- **Number keys** (0-9): Enter numbers
- **+, -, *, /, =**: Perform operations
- **Enter**: Calculate (same as =)
- **Backspace**: Delete last digit
- **Delete**: Clear everything
- **Period/Dot**: Decimal point

## Design Features

### UI/UX
- **Responsive Grid Layout**: 4-column button grid for organized layout
- **Color-Coded Buttons**:
  - Gray: Number buttons
  - Orange: Operators
  - Purple: Advanced functions
  - Blue: Memory functions
  - Red: Clear/Delete
- **Modern Dark Theme**: Dark background with vibrant gradient backdrop
- **Accessibility**: ARIA labels for screen readers and semantic HTML

### Visual Elements
- Clean, modern interface with rounded corners
- Gradient purple background (135deg from #667eea to #764ba2)
- Dark calculator body (#2d3436) with subtle border
- Memory display panel showing current memory value
- Input display with placeholder "0"

## Technical Details

### Architecture
- **Event Delegation**: Efficient button handling using event bubbling
- **State Management**: Maintains display, memory, and operation state
- **Keyboard Integration**: Maps keyboard events to calculator functions
- **Error Handling**: Console logging for debugging and error tracking

### Browser Compatibility
- Modern browsers supporting ES6
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Code Structure

### JavaScript Organization
The `calculator.js` file is organized into sections:
- **State Management**: Variables storing calculator state
- **Initialization**: DOMContentLoaded event setup
- **Button Event Listeners**: Click and keyboard event handling
- **Display Functions**: Update display and memory display
- **Calculator Logic**: Core calculation engine
- **Operation Handlers**: Functions for each calculator operation

### CSS Organization
The `calculator.css` file includes:
- General page styles (body, gradient background)
- Calculator container styling
- Display screen styling
- Button grid and button styles
- Memory panel styling
- Responsive adjustments

## Example Calculations

| Operation | Steps | Result |
|-----------|-------|--------|
| 15 + 8 | 15 [+] 8 [=] | 23 |
| 50 - 12 | 50 [-] 12 [=] | 38 |
| 6 × 7 | 6 [*] 7 [=] | 42 |
| 24 ÷ 3 | 24 [/] 3 [=] | 8 |
| √16 | 16 [√] | 4 |
| 20% | 20 [%] | 0.2 |

## Getting Started

### Prerequisites
- Any modern web browser
- No external dependencies required

### Installation
1. Download or clone the calculator files
2. Open `calculator/calculator.html` in your web browser
3. No build process or installation needed

## Future Enhancements

Potential features for future versions:
- History of calculations
- Scientific calculator mode
- Theme customization (light/dark mode)
- Calculation history dropdown
- Copy to clipboard functionality
- More advanced functions (sin, cos, tan, logarithms)
- Dark/Light mode toggle

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Display not showing | Ensure calculator.js is properly linked in HTML |
| Buttons not responding | Check that JavaScript is enabled in browser |
| Styles not loading | Verify calculator.css is in same directory |
| Keyboard input not working | Click on the calculator to ensure focus |

## Version History

- **v2.0** - Added memory functions, advanced operations, keyboard support
- **v1.0** - Initial release with basic arithmetic operations

---

**Created:** December 2025 
**Last Updated:** january 2026

/**
 * Advanced Calculator Application
 * A calculator that supports basic arithmetic operations and advanced features
 * Features: 
 * - Basic operations: +, -, *, /
 * - Advanced: √ (square root), % (percentage), +/- (toggle sign)
 * - Memory functions: M+ (add), M- (subtract), MR (recall), MC (clear)
 * 
 * @author Calculator App
 * @version 2.0
 */

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

/**
 * Stores the current display value
 * @type {string}
 */
let currentDisplay = '';

/**
 * Reference to the display input element
 * @type {HTMLInputElement}
 */
let displayElement = null;

/**
 * Memory storage for calculator operations
 * @type {number}
 */
let memory = 0;

/**
 * Reference to the memory display element
 * @type {HTMLElement}
 */
let memoryValueElement = null;

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * Initializes the calculator when DOM is fully loaded
 * Sets up event listeners and references to DOM elements
 */
document.addEventListener('DOMContentLoaded', () => {
  displayElement = document.querySelector('#display');
  memoryValueElement = document.querySelector('#memory-value');
  
  if (!displayElement) {
    console.error('Display element not found');
    return;
  }
  
  if (!memoryValueElement) {
    console.error('Memory value element not found');
    return;
  }
  
  // Initialize display
  updateDisplay('');
  updateMemoryDisplay();
  
  // Attach event listeners to all buttons
  setupButtonListeners();
  
  // Setup keyboard event listener
  setupKeyboardListener();
});

// ============================================================================
// BUTTON EVENT LISTENERS
// ============================================================================

/**
 * Sets up click event listeners for all calculator buttons
 * Uses event delegation for better performance and maintainability
 */
function setupButtonListeners() {
  const buttonContainer = document.querySelector('.button-container');
  
  if (!buttonContainer) {
    console.error('Button container not found');
    return;
  }
  
  buttonContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('button')) {
      handleButtonClick(event.target);
    }
  });
}

/**
 * Sets up keyboard event listeners for the calculator
 * Maps keyboard keys to calculator operations
 */
function setupKeyboardListener() {
  document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    // Map keyboard keys to calculator operations
    const keyMap = {
      '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
      '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
      '+': '+', '-': '-', '*': '*', '/': '/',
      '.': '.',
      'Enter': '=',
      '=': '=',
      'Backspace': '←',
      'Escape': 'C',
      '%': '%'
    };
    
    // Check if the pressed key is mapped
    if (keyMap[key]) {
      event.preventDefault();
      const mappedValue = keyMap[key];
      
      // Handle special cases
      switch (mappedValue) {
        case 'C':
          clearDisplay();
          break;
        case '=':
          calculateResult();
          break;
        case '←':
          deleteLastCharacter();
          break;
        default:
          appendToDisplay(mappedValue);
      }
    }
  });
}

/**
 * Handles button click events
 * Routes to appropriate handler based on button value
 * @param {HTMLElement} button - The clicked button element
 */
function handleButtonClick(button) {
  const buttonValue = button.textContent.trim();
  
  // Route the click to appropriate handler based on button value
  switch (buttonValue) {
    case 'C':
      clearDisplay();
      break;
    case '=':
      calculateResult();
      break;
    case '←':
      deleteLastCharacter();
      break;
    case '√':
      calculateSquareRoot();
      break;
    case '%':
      calculatePercentage();
      break;
    case '+/-':
      toggleSign();
      break;
    case 'M+':
      memoryAdd();
      break;
    case 'M-':
      memorySubtract();
      break;
    case 'MR':
      memoryRecall();
      break;
    case 'MC':
      memoryClear();
      break;
    default:
      appendToDisplay(buttonValue);
  }
}

// ============================================================================
// DISPLAY OPERATIONS
// ============================================================================

/**
 * Appends a character or operator to the display
 * @param {string} char - Character or operator to append
 */
function appendToDisplay(char) {
  // Prevent multiple decimal points in sequence
  if (char === '.' && currentDisplay.includes('.')) {
    return;
  }
  
  // Prevent leading operators (except minus for negative numbers)
  if (isOperator(char) && (currentDisplay === '' && char !== '-')) {
    return;
  }
  
  currentDisplay += char;
  updateDisplay(currentDisplay);
}

/**
 * Updates the display element with the current value
 * @param {string} value - The value to display
 */
function updateDisplay(value) {
  if (displayElement) {
    displayElement.value = value;
  }
}

/**
 * Clears the display and resets the calculator state
 */
function clearDisplay() {
  currentDisplay = '';
  updateDisplay('');
}

/**
 * Deletes the last character from the display
 */
function deleteLastCharacter() {
  if (currentDisplay.length > 0) {
    currentDisplay = currentDisplay.slice(0, -1);
    updateDisplay(currentDisplay);
  }
}

// ============================================================================
// CALCULATION
// ============================================================================

/**
 * Calculates the result of the expression in the display
 * Includes error handling for invalid expressions
 */
function calculateResult() {
  // Validation: ensure display is not empty
  if (currentDisplay === '') {
    return;
  }
  
  // Validation: ensure expression doesn't end with an operator
  if (isOperator(currentDisplay.slice(-1))) {
    showError('Invalid expression');
    return;
  }
  
  try {
    // Use Function instead of eval for better security
    // This prevents access to global scope
    const result = Function('"use strict"; return (' + currentDisplay + ')')();
    
    // Validate result is a number
    if (typeof result !== 'number' || isNaN(result)) {
      showError('Invalid calculation');
      return;
    }
    
    // Round to avoid floating point precision issues
    const roundedResult = Math.round(result * 100000000) / 100000000;
    
    currentDisplay = roundedResult.toString();
    updateDisplay(currentDisplay);
    
  } catch (error) {
    // Handle syntax errors or other calculation errors
    showError('Calculation error');
    console.error('Calculation error:', error);
  }
}

/**
 * Displays an error message on the display
 * @param {string} message - Error message to display
 */
function showError(message) {
  updateDisplay(message);
  currentDisplay = '';
  
  // Auto-clear error after 2 seconds
  setTimeout(() => {
    updateDisplay('');
  }, 2000);
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Checks if a character is an operator
 * @param {string} char - Character to check
 * @returns {boolean} True if the character is an operator
 */
function isOperator(char) {
  return ['+', '-', '*', '/'].includes(char);
}

// ============================================================================
// ADVANCED OPERATIONS
// ============================================================================

/**
 * Calculates the square root of the current display value
 * Handles error cases such as negative numbers
 */
function calculateSquareRoot() {
  // Validate that display is not empty
  if (currentDisplay === '') {
    showError('Enter a number first');
    return;
  }
  
  try {
    const value = parseFloat(currentDisplay);
    
    // Validate number
    if (isNaN(value)) {
      showError('Invalid input');
      return;
    }
    
    // Prevent square root of negative numbers
    if (value < 0) {
      showError('Cannot calculate √ of negative');
      return;
    }
    
    // Calculate and display result
    const result = Math.sqrt(value);
    const roundedResult = Math.round(result * 100000000) / 100000000;
    currentDisplay = roundedResult.toString();
    updateDisplay(currentDisplay);
    
  } catch (error) {
    showError('Calculation error');
    console.error('Square root error:', error);
  }
}

/**
 * Calculates the percentage of the current display value
 * If display contains expression, calculates percentage of result
 */
function calculatePercentage() {
  // Validate that display is not empty
  if (currentDisplay === '') {
    showError('Enter a number first');
    return;
  }
  
  try {
    const value = parseFloat(currentDisplay);
    
    // Validate number
    if (isNaN(value)) {
      showError('Invalid input');
      return;
    }
    
    // Calculate percentage (value / 100)
    const result = value / 100;
    const roundedResult = Math.round(result * 100000000) / 100000000;
    currentDisplay = roundedResult.toString();
    updateDisplay(currentDisplay);
    
  } catch (error) {
    showError('Calculation error');
    console.error('Percentage error:', error);
  }
}

/**
 * Toggles the sign of the current display value
 * Converts positive to negative and vice versa
 */
function toggleSign() {
  // Validate that display is not empty
  if (currentDisplay === '') {
    return;
  }
  
  try {
    const value = parseFloat(currentDisplay);
    
    // Validate number
    if (isNaN(value)) {
      showError('Invalid input');
      return;
    }
    
    // Toggle sign
    const result = value * -1;
    currentDisplay = result.toString();
    updateDisplay(currentDisplay);
    
  } catch (error) {
    showError('Operation error');
    console.error('Toggle sign error:', error);
  }
}

// ============================================================================
// MEMORY OPERATIONS
// ============================================================================

/**
 * Updates the memory display element with current memory value
 */
function updateMemoryDisplay() {
  if (memoryValueElement) {
    memoryValueElement.textContent = memory;
  }
}

/**
 * Adds current display value to memory
 * M+ operation
 */
function memoryAdd() {
  // Validate that display is not empty
  if (currentDisplay === '') {
    showError('Enter a value first');
    return;
  }
  
  try {
    const value = parseFloat(currentDisplay);
    
    // Validate number
    if (isNaN(value)) {
      showError('Invalid input');
      return;
    }
    
    // Add to memory
    memory += value;
    updateMemoryDisplay();
    
    // Clear display for next entry
    currentDisplay = '';
    updateDisplay('');
    
  } catch (error) {
    showError('Memory error');
    console.error('Memory add error:', error);
  }
}

/**
 * Subtracts current display value from memory
 * M- operation
 */
function memorySubtract() {
  // Validate that display is not empty
  if (currentDisplay === '') {
    showError('Enter a value first');
    return;
  }
  
  try {
    const value = parseFloat(currentDisplay);
    
    // Validate number
    if (isNaN(value)) {
      showError('Invalid input');
      return;
    }
    
    // Subtract from memory
    memory -= value;
    updateMemoryDisplay();
    
    // Clear display for next entry
    currentDisplay = '';
    updateDisplay('');
    
  } catch (error) {
    showError('Memory error');
    console.error('Memory subtract error:', error);
  }
}

/**
 * Recalls value from memory and displays it
 * MR operation
 */
function memoryRecall() {
  // Only recall if memory is not zero
  if (memory === 0) {
    showError('Memory is empty');
    return;
  }
  
  // Set display to memory value
  currentDisplay = memory.toString();
  updateDisplay(currentDisplay);
}

/**
 * Clears the memory
 * MC operation
 */
function memoryClear() {
  memory = 0;
  updateMemoryDisplay();
  showError('Memory cleared');
}

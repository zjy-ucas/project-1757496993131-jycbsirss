'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [display, setDisplay] = useState('0');
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);
  const [activeButton, setActiveButton] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Apply dark mode class to body
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Add visual feedback when buttons are pressed
  const handleButtonPress = (action: () => void, buttonId: string) => {
    setActiveButton(buttonId);
    action();
    setTimeout(() => setActiveButton(null), 150);
  };

  const handleNumberInput = (number: string) => {
    if (waitingForSecondOperand) {
      setDisplay(number);
      setWaitingForSecondOperand(false);
    } else {
      setDisplay(display === '0' ? number : display + number);
    }
  };

  const handleDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplay('0.');
      setWaitingForSecondOperand(false);
      return;
    }

    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperator = (nextOperator: string) => {
    const inputValue = parseFloat(display);

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = calculate(firstOperand, inputValue, operator);
      setDisplay(String(result));
      setFirstOperand(result);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };

  const calculate = (first: number, second: number, operator: string): number => {
    switch (operator) {
      case '+':
        return first + second;
      case '-':
        return first - second;
      case '×':
        return first * second;
      case '÷':
        return first / second;
      default:
        return second;
    }
  };

  const handleEquals = () => {
    if (firstOperand === null || operator === null) return;

    const inputValue = parseFloat(display);
    const result = calculate(firstOperand, inputValue, operator);

    setDisplay(String(result));
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const handleClear = () => {
    setDisplay('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const handleDelete = () => {
    if (display.length === 1 || (display.length === 2 && display.startsWith('-'))) {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50'
    } flex flex-col items-center justify-center p-4`}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={toggleDarkMode}
              className={`ml-auto p-2 rounded-full ${
                isDarkMode 
                  ? 'bg-gray-700 text-yellow-300 hover:bg-gray-600' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              } transition-colors duration-300`}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>
          <h1 className={`text-4xl font-bold bg-gradient-to-r ${
            isDarkMode 
              ? 'from-indigo-400 to-purple-400' 
              : 'from-indigo-600 to-purple-600'
          } bg-clip-text text-transparent mb-2`}>
            Modern Calculator
          </h1>
          <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
            A sleek and powerful calculation tool
          </p>
        </div>
        
        <div className={`transition-all duration-300 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-white/30'
        }`}>
          {/* Display */}
          <div className={`p-6 ${
            isDarkMode 
              ? 'bg-gradient-to-r from-gray-900 to-gray-800' 
              : 'bg-gradient-to-r from-gray-900 to-gray-800'
          } rounded-t-3xl`}>
            <div className={`text-right text-5xl font-mono font-bold py-6 px-4 rounded-2xl overflow-x-auto shadow-inner ${
              isDarkMode 
                ? 'bg-black/30 text-gray-100' 
                : 'bg-black/20 text-white'
            }`}>
              {display}
            </div>
          </div>
          
          {/* Keypad */}
          <div className={`grid grid-cols-4 gap-4 p-6 rounded-b-3xl ${
            isDarkMode 
              ? 'bg-gradient-to-b from-gray-800/50 to-gray-900/50' 
              : 'bg-gradient-to-b from-gray-100/50 to-gray-50/50'
          }`}>
            <button 
              onClick={() => handleButtonPress(handleClear, 'ac')}
              className={`col-span-2 py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === 'ac' 
                  ? 'scale-95 bg-red-700 text-white shadow-inner' 
                  : isDarkMode
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-xl'
              }`}
            >
              AC
            </button>
            <button 
              onClick={() => handleButtonPress(handleDelete, 'del')}
              className={`py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === 'del' 
                  ? 'scale-95 bg-amber-700 text-white shadow-inner' 
                  : isDarkMode
                    ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-amber-500 hover:bg-amber-600 text-white shadow-lg hover:shadow-xl'
              }`}
            >
              DEL
            </button>
            <button 
              onClick={() => handleButtonPress(() => handleOperator('÷'), 'divide')}
              className={`py-4 rounded-2xl text-xl font-bold transition-all duration-200 transform ${
                activeButton === 'divide' 
                  ? 'scale-95 bg-violet-700 text-white shadow-inner' 
                  : isDarkMode
                    ? 'bg-violet-600 hover:bg-violet-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-violet-500 hover:bg-violet-600 text-white shadow-lg hover:shadow-xl'
              }`}
            >
              ÷
            </button>
            
            <button 
              onClick={() => handleButtonPress(() => handleNumberInput('7'), '7')}
              className={`py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === '7' 
                  ? 'scale-95 bg-gray-300 text-gray-800 shadow-inner' 
                  : isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-lg hover:shadow-xl'
              }`}
            >
              7
            </button>
            <button 
              onClick={() => handleButtonPress(() => handleNumberInput('8'), '8')}
              className={`py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === '8' 
                  ? 'scale-95 bg-gray-300 text-gray-800 shadow-inner' 
                  : isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-lg hover:shadow-xl'
              }`}
            >
              8
            </button>
            <button 
              onClick={() => handleButtonPress(() => handleNumberInput('9'), '9')}
              className={`py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === '9' 
                  ? 'scale-95 bg-gray-300 text-gray-800 shadow-inner' 
                  : isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-lg hover:shadow-xl'
              }`}
            >
              9
            </button>
            <button 
              onClick={() => handleButtonPress(() => handleOperator('×'), 'multiply')}
              className={`py-4 rounded-2xl text-xl font-bold transition-all duration-200 transform ${
                activeButton === 'multiply' 
                  ? 'scale-95 bg-violet-700 text-white shadow-inner' 
                  : isDarkMode
                    ? 'bg-violet-600 hover:bg-violet-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-violet-500 hover:bg-violet-600 text-white shadow-lg hover:shadow-xl'
              }`}
            >
              ×
            </button>
            
            <button 
              onClick={() => handleButtonPress(() => handleNumberInput('4'), '4')}
              className={`py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === '4' 
                  ? 'scale-95 bg-gray-300 text-gray-800 shadow-inner' 
                  : isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-lg hover:shadow-xl'
              }`}
            >
              4
            </button>
            <button 
              onClick={() => handleButtonPress(() => handleNumberInput('5'), '5')}
              className={`py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === '5' 
                  ? 'scale-95 bg-gray-300 text-gray-800 shadow-inner' 
                  : isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-lg hover:shadow-xl'
              }`}
            >
              5
            </button>
            <button 
              onClick={() => handleButtonPress(() => handleNumberInput('6'), '6')}
              className={`py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === '6' 
                  ? 'scale-95 bg-gray-300 text-gray-800 shadow-inner' 
                  : isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-lg hover:shadow-xl'
              }`}
            >
              6
            </button>
            <button 
              onClick={() => handleButtonPress(() => handleOperator('-'), 'subtract')}
              className={`py-4 rounded-2xl text-xl font-bold transition-all duration-200 transform ${
                activeButton === 'subtract' 
                  ? 'scale-95 bg-violet-700 text-white shadow-inner' 
                  : isDarkMode
                    ? 'bg-violet-600 hover:bg-violet-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-violet-500 hover:bg-violet-600 text-white shadow-lg hover:shadow-xl'
              }`}
            >
              -
            </button>
            
            <button 
              onClick={() => handleButtonPress(() => handleNumberInput('1'), '1')}
              className={`py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === '1' 
                  ? 'scale-95 bg-gray-300 text-gray-800 shadow-inner' 
                  : isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-lg hover:shadow-xl'
              }`}
            >
              1
            </button>
            <button 
              onClick={() => handleButtonPress(() => handleNumberInput('2'), '2')}
              className={`py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === '2' 
                  ? 'scale-95 bg-gray-300 text-gray-800 shadow-inner' 
                  : isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-lg hover:shadow-xl'
              }`}
            >
              2
            </button>
            <button 
              onClick={() => handleButtonPress(() => handleNumberInput('3'), '3')}
              className={`py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === '3' 
                  ? 'scale-95 bg-gray-300 text-gray-800 shadow-inner' 
                  : isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-lg hover:shadow-xl'
              }`}
            >
              3
            </button>
            <button 
              onClick={() => handleButtonPress(() => handleOperator('+'), 'add')}
              className={`py-4 rounded-2xl text-xl font-bold transition-all duration-200 transform ${
                activeButton === 'add' 
                  ? 'scale-95 bg-violet-700 text-white shadow-inner' 
                  : isDarkMode
                    ? 'bg-violet-600 hover:bg-violet-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-violet-500 hover:bg-violet-600 text-white shadow-lg hover:shadow-xl'
              }`}
            >
              +
            </button>
            
            <button 
              onClick={() => handleButtonPress(() => handleNumberInput('0'), '0')}
              className={`col-span-2 py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === '0' 
                  ? 'scale-95 bg-gray-300 text-gray-800 shadow-inner' 
                  : isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-lg hover:shadow-xl'
              }`}
            >
              0
            </button>
            <button 
              onClick={() => handleButtonPress(handleDecimal, 'decimal')}
              className={`py-4 rounded-2xl text-lg font-bold transition-all duration-200 transform ${
                activeButton === 'decimal' 
                  ? 'scale-95 bg-gray-300 text-gray-800 shadow-inner' 
                  : isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800 shadow-lg hover:shadow-xl'
              }`}
            >
              .
            </button>
            <button 
              onClick={() => handleButtonPress(handleEquals, 'equals')}
              className={`py-4 rounded-2xl text-xl font-bold transition-all duration-200 transform ${
                activeButton === 'equals' 
                  ? 'scale-95 bg-emerald-700 text-white shadow-inner' 
                  : isDarkMode
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg hover:shadow-xl'
              }`}
            >
              =
            </button>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Experience seamless calculations with style
          </p>
        </div>
      </div>
    </div>
  );
}

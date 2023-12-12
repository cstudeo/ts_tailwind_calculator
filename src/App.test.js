import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('Calculator App', () => {
  const clickButtons = (buttonNames) => {
    buttonNames.forEach(name => {
      const button = screen.getByRole('button', { name });
      fireEvent.click(button);
    });
  };

  test('renders the calculator with initial state', () => {
    render(<App />);
    expect(screen.getByText('Simple Calculator')).toBeInTheDocument();
  });

  test('handles number button clicks and sum operation', () => {
    const { container } = render(<App />);
    clickButtons(['1', '+', '2', '=']);
    const resultElement = container.querySelector('.text-4xl.m-5');
    expect(resultElement).toHaveTextContent('3');
  });

  test('handles number button clicks and expression', () => {
    const { container } = render(<App />);
    clickButtons(['(','1', '+', '2', ')', '*', '(', '2', '+', '3', ')', '=']); // expression (1+2)*(2+3)
    const resultElement = container.querySelector('.text-4xl.m-5');
    expect(resultElement).toHaveTextContent('15');
  });

  test('Nan in case of wrong expression', () => {
    const { container } = render(<App />);
    clickButtons(['(','1', '+', '2', ')', '*', '(', '2', '+', '3', '(', '=']);
    const resultElement = container.querySelector('.text-4xl.m-5');
    expect(resultElement).toHaveTextContent('NaN');
  });


});

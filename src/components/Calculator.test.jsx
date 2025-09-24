import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Calculator from './Calculator'

test('renders calculator and performs addition', () => {
  render(<Calculator />)
  const btn1 = screen.getByRole('button', { name: /key 1/i })
  const btnPlus = screen.getByRole('button', { name: /key \+/i })
  const btn2 = screen.getByRole('button', { name: /key 2/i })
  const btnEq = screen.getByRole('button', { name: /key =/i })

  fireEvent.click(btn1)
  fireEvent.click(btnPlus)
  fireEvent.click(btn2)
  fireEvent.click(btnEq)

  const value = screen.getByTestId('display-value')
  expect(value).toHaveTextContent('3')
})



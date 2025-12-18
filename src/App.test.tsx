import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App component', () => {
  it('renders the heading and initial count', () => {
    render(<App />)

    // Heading
    expect(
      screen.getByRole('heading', { name: /vite \+ react/i })
    ).toBeInTheDocument()

    // Initial button text
    expect(
      screen.getByRole('button', { name: /count is 0/i })
    ).toBeInTheDocument()
  })

  it('increments count when button is clicked', () => {
    render(<App />)

    const button = screen.getByRole('button', { name: /count is 0/i })
    fireEvent.click(button)

    expect(
      screen.getByRole('button', { name: /count is 1/i })
    ).toBeInTheDocument()
  })
})

import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { HabitCard } from '@/features/habits/components/HabitCard'

describe('HabitCard Component', () => {
  const mockOnToggle = jest.fn()
  const defaultProps = {
    id: 1,
    title: 'Use Reusable Water Bottle',
    streak: 5,
    impact: '0.5kg CO2',
    completed: false,
    onToggle: mockOnToggle
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders correctly with given props', () => {
    render(<HabitCard {...defaultProps} />)
    
    expect(screen.getByText('Use Reusable Water Bottle')).toBeInTheDocument()
    expect(screen.getByText('5 Day Streak')).toBeInTheDocument()
    expect(screen.getByText('Saves 0.5kg CO2')).toBeInTheDocument()
  })

  it('calls onToggle when button is clicked', () => {
    render(<HabitCard {...defaultProps} />)
    
    const button = screen.getByRole('button', { name: /Mark Use Reusable Water Bottle as complete/i })
    fireEvent.click(button)
    expect(mockOnToggle).toHaveBeenCalledWith(1)
  })

  it('has correct aria labels when completed', () => {
    render(<HabitCard {...defaultProps} completed={true} />)
    
    expect(screen.getByRole('button', { name: /Mark Use Reusable Water Bottle as incomplete/i })).toBeInTheDocument()
  })
})

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { CalculatorForm } from '@/features/calculator/components/CalculatorForm';

describe('CalculatorForm Component', () => {
  it('renders step 1 initially', () => {
    render(<CalculatorForm />);
    
    expect(screen.getByText('Transportation Habits')).toBeInTheDocument();
    expect(screen.getByLabelText('Primary Vehicle Type')).toBeInTheDocument();
    expect(screen.getByLabelText('Miles driven per week')).toBeInTheDocument();
    expect(screen.getByLabelText('Flights taken this year')).toBeInTheDocument();
  });

  it('can proceed to step 2', () => {
    render(<CalculatorForm />);
    
    const nextButton = screen.getByRole('button', { name: /Next: Energy Usage/i });
    fireEvent.click(nextButton);
    
    expect(screen.getByText('Calculating Your Footprint...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Restart Calculator/i })).toBeInTheDocument();
  });

  it('can restart the calculator from step 2', () => {
    render(<CalculatorForm />);
    
    // Go to step 2
    fireEvent.click(screen.getByRole('button', { name: /Next: Energy Usage/i }));
    
    // Restart
    fireEvent.click(screen.getByRole('button', { name: /Restart Calculator/i }));
    
    expect(screen.getByText('Transportation Habits')).toBeInTheDocument();
  });
});

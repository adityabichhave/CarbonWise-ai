import React from 'react';
import { render, screen } from '@testing-library/react';
import { LeaderboardList } from '@/features/dashboard/components/LeaderboardList';

describe('LeaderboardList Component', () => {
  it('renders the leaderboard headers', () => {
    render(<LeaderboardList />);
    
    expect(screen.getByRole('columnheader', { name: /Rank/i })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: /Eco Warrior/i })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: /Level/i })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: /Score/i })).toBeInTheDocument();
  });

  it('renders the top leaders', () => {
    render(<LeaderboardList />);
    
    expect(screen.getByText('Sarah J.')).toBeInTheDocument();
    expect(screen.getByText('Aditya K.')).toBeInTheDocument();
    expect(screen.getByText('9,850')).toBeInTheDocument();
    expect(screen.getByText('Planet Hero')).toBeInTheDocument();
  });

  it('highlights the current user', () => {
    render(<LeaderboardList />);
    
    // Check for the (You) text which is screen-reader only
    expect(screen.getByText('(You)')).toBeInTheDocument();
  });
});

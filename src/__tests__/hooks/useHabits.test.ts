import { renderHook, act } from '@testing-library/react';
import { useHabits } from '@/features/habits/hooks/useHabits';

describe('useHabits', () => {
  it('should initialize with default habits', () => {
    const { result } = renderHook(() => useHabits());
    expect(result.current.habits).toHaveLength(4);
    expect(result.current.habits[0].title).toBe('Use Reusable Water Bottle');
  });

  it('should toggle habit completion status', () => {
    const { result } = renderHook(() => useHabits());
    const initialCompleted = result.current.habits[1].completed; // initially false

    act(() => {
      result.current.toggleHabit(2);
    });

    expect(result.current.habits[1].completed).toBe(!initialCompleted);
    
    act(() => {
      result.current.toggleHabit(2);
    });

    expect(result.current.habits[1].completed).toBe(initialCompleted);
  });
});

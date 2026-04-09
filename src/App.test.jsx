import { beforeEach, describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'

describe('Goal manager create goal feature', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('creates a new goal and shows it in pending list when Add is clicked', () => {
    render(<App />)

    const goalInput = screen.getByPlaceholderText('Add a new goal')
    const addButton = screen.getByRole('button', { name: 'Add' })

    fireEvent.change(goalInput, { target: { value: 'Learn React testing' } })
    fireEvent.click(addButton)

    expect(screen.getByText('Learn React testing')).toBeInTheDocument()
    expect(goalInput).toHaveValue('')
    expect(screen.getByText('Goals to do')).toBeInTheDocument()
  })
})

describe('Goal manager read goal feature', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('reads saved goals from localStorage and renders them in the correct lists', async () => {
    const savedGoals = [
      {
        id: 1,
        text: 'Pending goal from storage',
        isDone: false,
      },
      {
        id: 2,
        text: 'Completed goal from storage',
        isDone: true,
      },
    ]

    localStorage.setItem('goal-manager-goals', JSON.stringify(savedGoals))

    render(<App />)

    expect(await screen.findByText('Pending goal from storage')).toBeInTheDocument()
    expect(await screen.findByText('Completed goal from storage')).toBeInTheDocument()
    expect(screen.getByText('Goals to do')).toBeInTheDocument()
    expect(screen.getByText('Goals done by me')).toBeInTheDocument()
  })
})

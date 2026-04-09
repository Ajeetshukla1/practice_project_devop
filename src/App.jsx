import { useEffect, useState } from 'react'
import GoalManager from './components/GoalManager'
import './App.css'

function App() {
  const [goals, setGoals] = useState([])
  const [newGoal, setNewGoal] = useState('')

  useEffect(() => {
    const savedGoals = localStorage.getItem('goal-manager-goals')

    if (savedGoals) {
      try {
        const parsedGoals = JSON.parse(savedGoals)
        if (Array.isArray(parsedGoals)) {
          setGoals(parsedGoals)
        }
      } catch {
        localStorage.removeItem('goal-manager-goals')
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('goal-manager-goals', JSON.stringify(goals))
  }, [goals])

  const handleAddGoal = (event) => {
    event.preventDefault()

    const trimmedGoal = newGoal.trim()
    if (!trimmedGoal) {
      return
    }

    const goal = {
      id: Date.now(),
      text: trimmedGoal,
      isDone: false,
    }

    setGoals((currentGoals) => [...currentGoals, goal])
    setNewGoal('')
  }

  const handleToggleGoal = (goalId) => {
    setGoals((currentGoals) =>
      currentGoals.map((goal) =>
        goal.id === goalId ? { ...goal, isDone: !goal.isDone } : goal,
      ),
    )
  }

  const handleDeleteGoal = (goalId) => {
    setGoals((currentGoals) =>
      currentGoals.filter((goal) => goal.id !== goalId),
    )
  }

  return (
    <main className="page">
      <GoalManager
        goals={goals}
        newGoal={newGoal}
        onGoalInputChange={setNewGoal}
        onAddGoal={handleAddGoal}
        onToggleGoal={handleToggleGoal}
        onDeleteGoal={handleDeleteGoal}
      />
    </main>
  )
}

export default App

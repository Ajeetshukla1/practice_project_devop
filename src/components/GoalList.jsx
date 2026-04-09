import GoalItem from './GoalItem'

function GoalList({ goals, onToggleGoal, onDeleteGoal, emptyMessage }) {
  if (goals.length === 0) {
    return <p className="empty-state">{emptyMessage}</p>
  }

  return (
    <ul className="goal-list">
      {goals.map((goal) => (
        <GoalItem
          key={goal.id}
          goal={goal}
          onToggleGoal={onToggleGoal}
          onDeleteGoal={onDeleteGoal}
        />
      ))}
    </ul>
  )
}

export default GoalList

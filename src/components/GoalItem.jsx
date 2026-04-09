function GoalItem({ goal, onToggleGoal, onDeleteGoal }) {
  return (
    <li className="goal-item">
      <p className={goal.isDone ? 'done' : ''}>{goal.text}</p>
      <div className="goal-actions">
        <button
          type="button"
          className="done-btn"
          onClick={() => onToggleGoal(goal.id)}
        >
          {goal.isDone ? 'Undo' : 'Mark as done'}
        </button>
        <button
          type="button"
          className="delete-btn"
          onClick={() => onDeleteGoal(goal.id)}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default GoalItem

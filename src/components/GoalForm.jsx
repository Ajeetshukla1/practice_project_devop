function GoalForm({ newGoal, onGoalInputChange, onAddGoal }) {
  return (
    <form className="goal-form" onSubmit={onAddGoal}>
      <label className="sr-only" htmlFor="goal-input">
        Add a new goal
      </label>
      <input
        id="goal-input"
        type="text"
        value={newGoal}
        placeholder="Add a new goal"
        onChange={(event) => onGoalInputChange(event.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  )
}

export default GoalForm

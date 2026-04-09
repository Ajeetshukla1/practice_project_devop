import GoalForm from './GoalForm'
import GoalList from './GoalList'

function GoalManager({
  goals,
  newGoal,
  onGoalInputChange,
  onAddGoal,
  onToggleGoal,
  onDeleteGoal,
}) {
  const pendingGoals = goals.filter((goal) => !goal.isDone)
  const doneGoals = goals.filter((goal) => goal.isDone)
  const completedCount = goals.filter((goal) => goal.isDone).length

  return (
    <section className="goal-card">
      <header className="goal-header">
        <p className="eyebrow">Goal Manager</p>
        <h1>Plan. Track. Finish.</h1>
        <p>
          Add your goals, mark them done, and keep your list focused.
        </p>
      </header>

      <GoalForm
        newGoal={newGoal}
        onGoalInputChange={onGoalInputChange}
        onAddGoal={onAddGoal}
      />

      <div className="goal-stats" aria-live="polite">
        <span>Total: {goals.length}</span>
        <span>Completed: {completedCount}</span>
      </div>

      <div className="goal-columns">
        <section className="goal-column">
          <h2 className="list-title">Goals to do</h2>
          <GoalList
            goals={pendingGoals}
            onToggleGoal={onToggleGoal}
            onDeleteGoal={onDeleteGoal}
            emptyMessage="No pending goals right now."
          />
        </section>

        <section className="goal-column">
          <h2 className="list-title">Goals done by me</h2>
          <GoalList
            goals={doneGoals}
            onToggleGoal={onToggleGoal}
            onDeleteGoal={onDeleteGoal}
            emptyMessage="No goals completed yet."
          />
        </section>
      </div>
    </section>
  )
}

export default GoalManager

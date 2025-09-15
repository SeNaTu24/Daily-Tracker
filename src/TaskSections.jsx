function TaskSections(props) {
    return (
        <div className="modern-card mb-4 p-4">
            <h2 className="card-title">TASK.QUEUE</h2>
            <div className="stats-badge mb-3">
                {props.taskList.filter((task) => task.text && task.text.trim() !== "").length} PROCESSES ACTIVE
            </div>
            <div className="input-group-modern mb-4">
                <input
                    type="text"
                    placeholder="// Initialize new process..."
                    value={props.newTask}
                    onChange={(e) => props.setTask(e.target.value)}
                    className="modern-input flex-grow-1"
                    onKeyPress={(e) => e.key === 'Enter' && props.addNewTask()}
                />

                <button onClick={props.addNewTask} className="btn modern-btn btn-success-modern">
                    DEPLOY
                </button>
            </div>
            <div>{props.showTask}
                
            </div>
        </div>
    );
}

export default TaskSections;

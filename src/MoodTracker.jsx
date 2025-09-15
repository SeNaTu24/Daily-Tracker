export default function MoodTracker(props) {
    return (
        <div className="modern-card mb-4 p-4">
            <h2 className="card-title">MOOD.STATE</h2>
            <div className="stats-badge mb-3">
                STATUS: {props.currentMood}
            </div>
            <div className="btn-group-modern">
                <button onClick={props.UpdateMood} className="btn modern-btn btn-secondary-modern">
                    LOW_ENERGY
                </button>
                <button onClick={props.UpdateMood1} className="btn modern-btn btn-warning-modern">
                    PROCESSING
                </button>
                <button onClick={props.UpdateMood2} className="btn modern-btn btn-success-modern">
                    OPTIMIZED
                </button>
            </div>
        </div>
    );
}

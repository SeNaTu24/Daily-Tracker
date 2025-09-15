export default function WaterTracker(props) {
    return (
        <div className="modern-card mb-4 p-4">
            <h2 className="card-title">H2O.MODULE</h2>
            <div className="stats-badge mb-3">
                {props.waterCount} UNITS CONSUMED
            </div>
            <div className="btn-group-modern">
                <button onClick={props.OnClick} className="btn modern-btn btn-primary-modern flex-fill">
                    + INCREMENT
                </button>
                <button onClick={props.OnClickMinus} className="btn modern-btn btn-danger-modern flex-fill">
                    - DECREMENT
                </button>
            </div>
        </div>
    );
}



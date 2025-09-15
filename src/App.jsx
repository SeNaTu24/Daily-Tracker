import "./App.css";
import { useState } from "react";
import WaterTracker from "./WaterTracker";
import MoodTracker from "./MoodTracker";
import TaskSections from "./TaskSections";

function App() {
    const [waterCount, setWaterCount] = useState(0);
    const [currentMood, setcurrentMood] = useState("INITIALIZING");
    const [taskList, setTaskList] = useState([]);
    const [newTask, setTask] = useState("");

    const showTask = taskList.filter(task => task.text && task.text.trim() !== "").map((task) => {
        return (
            <div key={task.id} className={`task-item d-flex align-items-center ${task.Completed ? 'task-completed' : ''}`}>
                <input
                    type="checkbox"
                    checked={task.Completed}
                    onChange={() => toggleComplete(task.id)}
                    className="modern-checkbox me-3"
                />
                <p className={`mb-0 flex-grow-1 ${task.Completed ? 'task-text-completed' : ''}`}>{task.text}</p>
                <button
                    onClick={() => deleteTask(task.id)}
                    className="btn btn-sm modern-btn btn-danger-modern ms-3"
                >KILL</button>
            </div>
        );
    });

    function onReset() {
        setWaterCount(0);
        setcurrentMood("STANDBY");
        setTaskList([]);
    }
    
    function OnClick() {
        setWaterCount((prevCount) => prevCount + 1);
    }
    function OnClickMinus() {
        setWaterCount((prevCount) => prevCount - 1);
    }

    function UpdateMood() {
        setcurrentMood("LOW_ENERGY");
    }
    function UpdateMood1() {
        setcurrentMood("PROCESSING");
    }
    function UpdateMood2() {
        setcurrentMood("OPTIMIZED");
    }

    function addNewTask() {
        if (newTask.trim() === "") return;
        const newEntry = { id: crypto.randomUUID(), text: newTask,    Completed : false };
        setTaskList((prevTask) => [...prevTask, newEntry]);

        setTask("");
     
    }

    function toggleComplete (id){
        setTaskList((prevTask) => prevTask.map((task) => {
            if (task.id === id) {
                return { ...task, Completed: !task.Completed };
            }
            return task;
        }));

    }
    function deleteTask(id) {
        setTaskList((prevTask) => prevTask.filter((task) => task.id !== id));
    }

    return (
        <>
            <div className="container">
                <h1 className="text-center mb-4 main-title">DAILY.PROTOCOL</h1>
                <p className="text-center mb-5 subtitle">
                    // Decentralized habit tracking system
                </p>

                <WaterTracker
                    waterCount={waterCount}
                    OnClick={OnClick}
                    OnClickMinus={OnClickMinus}
                    onReset={onReset}
                />

                <MoodTracker
                    currentMood={currentMood}
                    UpdateMood={UpdateMood}
                    UpdateMood1={UpdateMood1}
                    UpdateMood2={UpdateMood2}
                />

                <TaskSections
                    taskList={taskList}
                    newTask={newTask}
                    setTask={setTask}
                    addNewTask={addNewTask}
                    showTask={showTask}
                    deleteTask={deleteTask}
                    toggleComplete={toggleComplete}
                />

                <button onClick={onReset} className="btn modern-btn btn-warning-modern reset-btn">
                    RESET.SYS
                </button>
            </div>
        </>
    );
}

export default App;

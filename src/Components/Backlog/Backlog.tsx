import { useState } from "react";
import styles from "../main.module.css";

type BacklogProps = {
    addIcon: string;
    backlogTasks: string[];
    setBacklogTasks: React.Dispatch<React.SetStateAction<string[]>>;
    onSelect: (name: string) => void;
}

function Backlog({addIcon, backlogTasks, setBacklogTasks, onSelect}: BacklogProps) {
    const [backlogBtn, setBacklogBtn] = useState(false);
    const [backlogInputValue, setBacklogInputValue] = useState<string>("");

    const onClickBacklog = () => {
        const newStateBacklog = !backlogBtn;
        setBacklogBtn(newStateBacklog);
    }

    const backlogTaskInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        setBacklogInputValue(event.target.value);
    }

    const submitBacklogTask = () => {
        setBacklogTasks(prevTasks => [...prevTasks, backlogInputValue]);
        setBacklogInputValue("");
    }

    return(
        <div className={styles.kanbanBlock}>
            <span>Backlog</span>

            <div className={styles.taskBlock}>
                {backlogTasks.map((task, index) => (
                    <span className={styles.task} onClick={() => onSelect(task)} key={index}>{task}</span>
                ))}
                {backlogBtn ? <input
                                autoFocus
                                value={backlogInputValue}
                                onChange={backlogTaskInput}
                                className={styles.input}
                                type="text" /> : null}
            </div>
                    
            <button style={backlogBtn ? (backlogInputValue ? {backgroundColor: "#0079bf"} : {backgroundColor: "#fff"}) : {backgroundColor: ""}}
                    onClick={!backlogInputValue ? onClickBacklog : submitBacklogTask}
                    className={styles.addTaskBtn}>
                {!backlogInputValue ? <img src={addIcon} alt="" /> : ""}
                <span style={backlogInputValue ? {color: "#fff"} : {color: "#5e6c84"}}>{backlogInputValue ? "Submit" : "Add card"}</span>
            </button>
        </div>
    )
}

export default Backlog;
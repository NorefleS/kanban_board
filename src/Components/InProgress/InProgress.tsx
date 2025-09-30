import { useState } from "react";
import styles from "../main.module.css";

type AddIcon = {
    addIcon: string;
    inProgressTasks: string[];
    readyTasks: string[];
    setInProgressTasks: React.Dispatch<React.SetStateAction<string[]>>;
    setReadyTasks: React.Dispatch<React.SetStateAction<string[]>>;
    onSelect: (name: string) => void;
}

function InProgress({addIcon, inProgressTasks, readyTasks, setInProgressTasks, setReadyTasks, onSelect}: AddIcon) {

    const [inProgressBtn, setInProgressBtn] = useState(false);
    const [inProgressInputValue, setInProgressInputValue] = useState<string>("");
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const onClickInProgress = () => {
        const newStateInProgress = !inProgressBtn;
        setInProgressBtn(newStateInProgress);
    }

    const inProgressTaskInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInProgressInputValue(event.target.value);
    }
    
    const submitInProgressTask = (index: number) => {
        setInProgressTasks(prevTasks => [...prevTasks, inProgressInputValue]);
        setReadyTasks(prev => prev.filter((task, indexElement) => indexElement !== index));
        setInProgressInputValue("");
        setInProgressBtn(false);
        setSelectedIndex(null);
    }

    const [inProgressList, setInProgressList] = useState(false);

    const showTaskList = () => {
        const newList = !inProgressList;
        setInProgressList(newList);
    }

    const selectTask = (index: number) => {
        setInProgressInputValue(readyTasks[index]);
        setSelectedIndex(index);
        setInProgressList(false);
    }

    return(
        <div className={styles.kanbanBlock}>
            <span>In Progress</span>

            <div className={styles.taskBlock}>
                {inProgressTasks.map((task, index) => (
                    <span className={styles.task} onClick={() => onSelect(task)} key={index}>{task}</span>
                ))}
                {inProgressBtn ? <input
                                    readOnly
                                    autoFocus
                                    className={styles.input}
                                    value={inProgressInputValue}
                                    onClick={showTaskList}
                                    onChange={inProgressTaskInput}
                                    type="text" /> : null}
                <div className={styles.dropdown} style={inProgressList ? {display: "flex"} : {display: "none"}}>
                    {readyTasks.map((task, index) => (
                    <span onClick={() => selectTask(index)} className={styles.task} key={index}>{task}</span>
                ))}
                </div>
            </div>
                    
            <button disabled={readyTasks.length === 0 ? true : false} style={inProgressBtn ? (inProgressInputValue ? {backgroundColor: "#0079bf"} : {backgroundColor: "#fff"}) : {backgroundColor: ""}}
                    onClick={selectedIndex != null ? () => submitInProgressTask(selectedIndex) : onClickInProgress}
                    className={styles.addTaskBtn}>
                {!inProgressInputValue ? <img src={addIcon} alt="" /> : ""}
                <span style={inProgressInputValue ? {color: "#fff"} : {color: "#5e6c84"}}>{inProgressInputValue ? "Submit" : "Add card"}</span>
            </button>
        </div>
    )
}

export default InProgress;
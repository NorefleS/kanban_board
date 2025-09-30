import { useState } from "react";
import styles from "../main.module.css";

interface ReadyProps {
    addIcon: string;
    readyTasks: string[];
    backlogTasks: string[];
    setReadyTasks: React.Dispatch<React.SetStateAction<string[]>>;
    setBacklogTasks: React.Dispatch<React.SetStateAction<string[]>>;
    onSelect: (name: string) => void;
}

function Ready({addIcon, readyTasks, backlogTasks, setReadyTasks, setBacklogTasks, onSelect}: ReadyProps) {
    const [readyBtn, setReadyBtn] = useState(false);
    const [readyInputValue, setReadyInputValue] = useState<string>("");
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const onClickReady = () => {
        const newStateReady = !readyBtn;
        setReadyBtn(newStateReady);
    }

    const readyTaskInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        setReadyInputValue(event.target.value);
    }
    
    const submitReadyTask = (index: number) => {
        setReadyTasks(prevTasks => [...prevTasks, backlogTasks[index]]);
        setBacklogTasks(prev => prev.filter((task, indexElement) => indexElement !== index));
        setReadyInputValue("");
        setReadyBtn(false);
        setSelectedIndex(null);
    }
    
    const [readyList, setReadyList] = useState(false);

    const showTaskList = () => {
        const newList = !readyList;
        setReadyList(newList);
    }

    const selectTask = (index: number) => {
        setReadyInputValue(backlogTasks[index]);
        setSelectedIndex(index);
        setReadyList(false);
    }
    
    return(
        <div className={styles.kanbanBlock}>
                <span>Ready</span>

                <div className={styles.taskBlock}>
                    {readyTasks.map((task, index) => (
                        <span className={styles.task} onClick={() => onSelect(task)} key={index}>{task}</span>
                    ))}
                    {readyBtn ? <input
                                    readOnly
                                    autoFocus
                                    className={styles.input} 
                                    value={readyInputValue}
                                    onClick={showTaskList}
                                    onChange={readyTaskInput}
                                    type="text" /> : null}
                    <div className={styles.dropdown} style={readyList ? {display: "flex"} : {display: "none"}}>
                        {backlogTasks.map((task, index) => (
                        <span onClick={() => selectTask(index)} className={styles.task} key={index}>{task}</span>
                    ))}
                    </div>
                </div>

                <button disabled={backlogTasks.length === 0 ? true : false} style={readyBtn ? (readyInputValue ? {backgroundColor: "#0079bf"} : {backgroundColor: "#fff"}) : {backgroundColor: ""}}
                        onClick={selectedIndex != null ? () => submitReadyTask(selectedIndex) : onClickReady}
                        className={styles.addTaskBtn}>
                    {!readyInputValue ? <img src={addIcon} alt="" /> : ""}
                    <span style={readyInputValue ? {color: "#fff"} : {color: "#5e6c84"}}>{readyInputValue ? "Submit" : "Add card"}</span>
                </button>
            </div>
    )
}

export default Ready;
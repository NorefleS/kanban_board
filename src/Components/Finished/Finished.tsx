import { useState } from "react";
import styles from "../main.module.css";

type FinishedProps = {
    addIcon: string;
    finishedTasks: string[];
    inProgressTasks: string[];
    setFinishedTasks: React.Dispatch<React.SetStateAction<string[]>>;
    setInProgressTasks: React.Dispatch<React.SetStateAction<string[]>>;
    onSelect: (name: string) => void;
}

function Finished({addIcon, finishedTasks, inProgressTasks, setFinishedTasks, setInProgressTasks, onSelect}: FinishedProps) {

    const [finishedBtn, setFinishedBtn] = useState(false);
    const [finishedInputValue, setFinishedInputValue] = useState<string>("");
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const onClickFinished = () => {
        const newStateFinished = !finishedBtn;
        setFinishedBtn(newStateFinished);
    }

    const finishedTaskInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        setFinishedInputValue(event.target.value);
    }

    const submitFinishedTask = (index: number) => {
        setFinishedTasks(prevTasks => [...prevTasks, finishedInputValue]);
        setInProgressTasks(prev => prev.filter((task, indexElement) => indexElement !== index));
        setFinishedInputValue("");
        setFinishedBtn(false);
        setSelectedIndex(null);
    }

    const [finishedList, setFinishedList] = useState(false);

    const showTaskList = () => {
        const newList = !finishedList;
        setFinishedList(newList);
    }

    const selectTask = (index: number) => {
        setFinishedInputValue(inProgressTasks[index]);
        setSelectedIndex(index);
        setFinishedList(false);
    }

    return(
        <div className={styles.kanbanBlock}>
            <span>Finished</span>

            <div className={styles.taskBlock}>
                {finishedTasks.map((task, index) => (
                    <span className={styles.task} onClick={() => onSelect(task)} key={index}>{task}</span>
                ))}
                {finishedBtn ? <input
                                    readOnly
                                    autoFocus
                                    className={styles.input}
                                    value={finishedInputValue}
                                    onClick={showTaskList}
                                    onChange={finishedTaskInput}
                                    type="text" /> : null}
                <div className={styles.dropdown} style={finishedList ? {display: "flex"} : {display: "none"}}>
                    {inProgressTasks.map((task, index) => (
                    <span onClick={() => selectTask(index)} className={styles.task} key={index}>{task}</span>
                ))}
                </div>
            </div>
                    
            <button disabled={inProgressTasks.length === 0 ? true : false} style={finishedBtn ? (finishedInputValue ? {backgroundColor: "#0079bf"} : {backgroundColor: "#fff"}) : {backgroundColor: ""}}
                    onClick={selectedIndex != null ? () => submitFinishedTask(selectedIndex) : onClickFinished}
                    className={styles.addTaskBtn}>
                {!finishedInputValue ? <img src={addIcon} alt="" /> : ""}
                <span style={finishedInputValue ? {color: "#fff"} : {color: "#5e6c84"}}>{finishedInputValue ? "Submit" : "Add card"}</span>
            </button>
        </div>
    )
}

export default Finished;
import { useState, useEffect } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import styles from "./taskpage.module.css";
import exit from "../../Images/exit.svg";

function TaskPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const taskName = id!; 

    const [descriptionBtn, setDescriptionBtn] = useState(false);
    const [textDescription, setTextDescription] = useState("");
    const [selectedText, setSelectedText] = useState("This task has no description");

    useEffect(() => {
        const saved = localStorage.getItem(`${taskName}`);
        if (saved) {
            setSelectedText(saved);
        }
    }, [taskName]);

    const onChangeForm: React.ChangeEventHandler<HTMLTextAreaElement> = (event) => {
        setTextDescription(event.target.value);
    }

    const handleDescriptionBtn = () => {
        const newStateDescriptionBtn = !descriptionBtn;
        setDescriptionBtn(newStateDescriptionBtn);
    }

    const submitDescription = () => {
        setDescriptionBtn(false);
        setSelectedText(textDescription);
        localStorage.setItem(`${taskName}`, textDescription);
        setTextDescription("");
    }

    return(
        <div className={styles.descriptionBlock}>
            <div className={styles.textBlock}>
                <span className={styles.taskName}>{taskName}</span>
                <p className={styles.description}>
                    {descriptionBtn ? <textarea 
                                        onChange={onChangeForm}
                                        className={styles.textarea}
                                        name="description"
                                        id="">{selectedText}
                                    </textarea> : textDescription
                    }{descriptionBtn ? "" : selectedText}
                </p>
                <button
                    className={styles.descriptionBtn}
                    onClick={textDescription ? submitDescription : handleDescriptionBtn}>{textDescription ? "Отправить" : "Изменить"}</button>
            </div>
            
            <button onClick={() => navigate('/')} className={styles.exit}><img src={exit} alt="Закрыть"/></button>
        </div>
    )
}

export default TaskPage;
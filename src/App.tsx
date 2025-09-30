import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from 'react-router-dom';
import styles from "./app.module.css"; // Медиа-запросы сделаны для разрешения - 375px
import TaskPage from "./pages/TaskPage/TaskPage";
import Header from "./Components/Header/Header";
import addIcon from "./Images/add-icon.svg";
import Backlog from "./Components/Backlog/Backlog";
import Ready from "./Components/Ready/Ready";
import InProgress from "./Components/InProgress/InProgress";
import Finished from "./Components/Finished/Finished";
import Footer from "./Components/Footer/Footer";

function App() {
    const navigate = useNavigate();

    const date = new Date();
    const [profileMenu, setProfileMenu] = useState(false);

    const onClickProfile= () => {
        const newStateProfileMenu = !profileMenu;
        setProfileMenu(newStateProfileMenu);
    }

    const [backlogTasks, setBacklogTasks] = useState<string[]>(() => {
        const saved = localStorage.getItem("backlogTasks");
        return saved ? JSON.parse(saved) : [
            "Login page – performance issues",
            "Sprint bugfix"
        ];
    });

    const [readyTasks, setReadyTasks] = useState<string[]>(() => {
        const saved = localStorage.getItem("readyTasks");
        return saved ? JSON.parse(saved) : [
            "Shop page – performance issues",
            "Checkout bugfix",
        ];
    });

    const [inProgressTasks, setInProgressTasks] = useState<string[]>(() => {
        const saved = localStorage.getItem("inProgressTasks");
        return saved ? JSON.parse(saved) : [
            "User page – performance issues",
            "Auth bugfix",
        ];
    });

    const [finishedTasks, setFinishedTasks] = useState<string[]>(() => {
        const saved = localStorage.getItem("finishedTasks");
        return saved ? JSON.parse(saved) : [
            "Main page – performance issues",
            "Main page bugfix",
        ];
    });

    useEffect(() => {
        localStorage.setItem("backlogTasks", JSON.stringify(backlogTasks));
        localStorage.setItem("readyTasks", JSON.stringify(readyTasks));
        localStorage.setItem("inProgressTasks", JSON.stringify(inProgressTasks));
        localStorage.setItem("finishedTasks", JSON.stringify(finishedTasks));
    }, [backlogTasks, readyTasks, inProgressTasks, finishedTasks]);

    const handleSelect = (name: string) => {
        navigate(`/item/${encodeURIComponent(name)}`);
    };

    return (
        <div className={styles.App}>
            <Header showProfileMenu={onClickProfile} isActive={profileMenu} />

            <main className={styles.main}>
                <Routes>
                    <Route
                        path="/"
                        element={
                            <div className={styles.mainBlock}>
                                <Backlog
                                    addIcon={addIcon}
                                    backlogTasks={backlogTasks}
                                    setBacklogTasks={setBacklogTasks}
                                    onSelect={handleSelect} />
                                <Ready
                                    addIcon={addIcon}
                                    readyTasks={readyTasks}
                                    backlogTasks={backlogTasks}
                                    setBacklogTasks={setBacklogTasks}
                                    setReadyTasks={setReadyTasks}
                                    onSelect={handleSelect} />
                                <InProgress
                                    addIcon={addIcon}
                                    inProgressTasks={inProgressTasks}
                                    readyTasks={readyTasks}
                                    setInProgressTasks={setInProgressTasks}
                                    setReadyTasks={setReadyTasks}
                                    onSelect={handleSelect} />
                                <Finished
                                    addIcon={addIcon}
                                    finishedTasks={finishedTasks}
                                    inProgressTasks={inProgressTasks}
                                    setFinishedTasks={setFinishedTasks}
                                    setInProgressTasks={setInProgressTasks}
                                    onSelect={handleSelect} />  
                            </div>
                        }
                    />
                    <Route
                        path="/item/:id"
                        element={
                            <div className={styles.mainRoute}>
                                <TaskPage />
                            </div>
                        }
                    />
                </Routes>
                </main>
            
            <Footer date={date} backlogCount={backlogTasks.length} finishedCount={finishedTasks.length} />
        </div>
    );
}

export default App;

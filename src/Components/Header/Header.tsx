import styles from "./header.module.css";
import profile from "../../Images/user-avatar.svg";
import arrowDown from "../../Images/arrow-down.svg";
import arrowUp from "../../Images/arrow-up.svg";
import profileMenuArrow from "../../Images/profileMenu-arrow.svg";

interface HeaderProps {
    isActive: boolean;
    showProfileMenu: () => void;
}

function Header({showProfileMenu, isActive}: HeaderProps) {
    return(
        <header className={styles.header}>
            <span className={styles.title}>Awesome Kanban Board</span>

            <div className={styles.profileBlock}>
                <div className={styles.profile} onClick={showProfileMenu}>
                <img src={profile} alt="" />
                <img src={`${isActive ? arrowUp : arrowDown}`} alt="" />
            </div>
            <div className={`${styles.profileMenu} ${isActive ? styles.active : styles.inactive}`}>
                <img className={styles.profileMenuArrow} src={profileMenuArrow} alt="" />
                <button className={styles.profileMenuBtn}>Profile</button>
                <button className={styles.profileMenuBtn}>Logout</button>
            </div>
            </div>
        </header>
    )
}

export default Header;
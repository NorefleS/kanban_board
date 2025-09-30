import styles from "./footer.module.css";

type FooterProps = {
    date: Date;
    backlogCount: number;
    finishedCount: number;
};

function Footer({date, backlogCount, finishedCount}: FooterProps) {
    return(
        <footer className={styles.footer}>
            <div className={styles.footerBlock}>
                <span className={styles.footerSpan}>{`Active tasks: ${backlogCount}`}</span>
                <span className={styles.footerSpan}>{`Finished tasks: ${finishedCount}`}</span>
            </div>
            <span className={styles.footerSpan}>{`Kanban board by Alex, ${date.getFullYear()}`}</span>
        </footer>
    )
}

export default Footer;
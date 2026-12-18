'use client';

import styles from "./SectionExpandButton.module.css";
import {Plus} from "lucide-react"

type Props = {
    open: boolean;
    onClick: () => void;
};

export default function SectionExpandButton({open, onClick} : Props) {
    return (
        <button
            type="button"
            className={`${styles.icon} ${open ? styles.open : ""}`}
            onClick={onClick}
            aria-expanded={open}
            aria-label={open ? "Collapse section" : "Expand section"}
        >
            <Plus />
        </button>
    );
}

import React from "react";
import { type Task } from "../types";

interface Props {
    task: Task;
    index: number;
    onToggle: (index: number) => void;
    onEdit: (index: number) => void;
    onDelete: (index: number) => void;
}

export const TaskItem: React.FC<Props> = ({ task, index, onToggle, onEdit, onDelete }) => {
    return (
        <li>
            <div className="taskItem">
                <div className={`task${task.completed ? " completed" : ""}`}>
                    <input
                        type="checkbox"
                        className="checkbox"
                        checked={task.completed}
                        onChange={() => onToggle(index)}
                    />
                    <p>{task.text}</p>
                </div>
                <div className="icons">
                    <img src="./src/img/edit.png" alt="edit" onClick={() => onEdit(index)} />
                    <img src="./src/img/bin.png" alt="delete" onClick={() => onDelete(index)} />
                </div>
            </div>
        </li>
    );
};
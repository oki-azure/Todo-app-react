import React, { useState, useEffect } from "react";
import { type Task } from "./types";
import { TaskItem } from "./components/TaskItem";
import { TaskInput } from "./components/TaskInput";
import "./App.css";

declare function confetti(config: {
    particleCount: number;
    angle: number;
    spread: number;
    origin: { x: number };
    colors: string[];
}): void;

export const App: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [input, setInput] = useState("");
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [confettiTriggered, setConfettiTriggered] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem("tasks");
        if (stored) setTasks(JSON.parse(stored));
    }, []);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
        updateStats();
    }, [tasks]);

    const addTask = () => {
        if (!input.trim()) return;

        if (editingIndex !== null) {
            const updated = [...tasks];
            updated[editingIndex] = { text: input.trim(), completed: false };
            setTasks(updated);
            setEditingIndex(null);
        } else {
            setTasks([...tasks, { text: input.trim(), completed: false }]);
        }

        setInput("");
    };

    const toggleTaskComplete = (index: number) => {
        const updated = [...tasks];
        updated[index].completed = !updated[index].completed;
        setTasks(updated);
    };

    const deleteTask = (index: number) => {
        setTasks(tasks.filter((_, i) => i !== index));
    };

    const editTask = (index: number) => {
        setInput(tasks[index].text);
        setEditingIndex(index);
    };

    const updateStats = () => {
        const completedTasks = tasks.filter((t) => t.completed).length;
        const totalTasks = tasks.length;
        const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

        const progressBar = document.getElementById("progress");
        if (progressBar) progressBar.style.width = `${progress}%`;

        const numbers = document.getElementById("numbers");
        if (numbers) numbers.innerText = `${completedTasks} / ${totalTasks}`;

        if (completedTasks === totalTasks && totalTasks !== 0) {
            if (!confettiTriggered) {
                blastConfetti();
                setConfettiTriggered(true);
            }
        } else {
            setConfettiTriggered(false);
        }
    };

    const blastConfetti = () => {
        const end = Date.now() + 5000;
        const colors = ["#bb0000", "#ffffff"];

        (function frame() {
            confetti({ particleCount: 2, angle: 60, spread: 55, origin: { x: 0 }, colors });
            confetti({ particleCount: 2, angle: 120, spread: 55, origin: { x: 1 }, colors });

            if (Date.now() < end) requestAnimationFrame(frame);
        })();
    };

    return (
        <div className="container">
            <div className="stats-container">
                <div className="details">
                    <h1>To-do App</h1>
                    <p>Keep it up</p>
                    <div id="progressBar">
                        <div id="progress"></div>
                    </div>
                </div>
                <div className="stats-numbers">
                    <p id="numbers">0 / 0</p>
                </div>
            </div>

            <TaskInput
                value={input}
                onChange={setInput}
                onSubmit={addTask}
                isEditing={editingIndex !== null}
            />

            <ul id="task-list">
                {tasks.map((task, index) => (
                    <TaskItem
                        key={index}
                        task={task}
                        index={index}
                        onToggle={toggleTaskComplete}
                        onEdit={editTask}
                        onDelete={deleteTask}
                    />
                ))}
            </ul>
        </div>
    );
};
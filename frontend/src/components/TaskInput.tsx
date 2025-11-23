import React from "react";

interface Props {
    value: string;
    onChange: (value: string) => void;
    onSubmit: () => void;
    isEditing: boolean;
}

export const TaskInput: React.FC<Props> = ({ value, onChange, onSubmit, isEditing }) => {
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}
        >
            <input
                type="text"
                placeholder="Write your task"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
            <button type="submit">{isEditing ? "✓" : "+"}</button>
        </form>
    );
};
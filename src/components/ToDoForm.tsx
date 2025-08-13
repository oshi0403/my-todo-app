import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import type { ToDoFormProps } from '../interface'

const ToDoForm: React.FC<ToDoFormProps> = ({ addTodo }) => {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        // 3. console.logの代わりに、親から受け取ったaddTodo関数を実行
        addTodo(inputValue);

        setInputValue('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={inputValue}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
                placeholder="やること追加"
            />
            <button type="submit">リストに追加</button>
        </form>
    );
};

export default ToDoForm;
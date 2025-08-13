export interface Todo{
    id: number;
    text: string;
    completed: boolean;
}

export interface ToDoFormProps{
    addTodo: (text:string) => void;
}
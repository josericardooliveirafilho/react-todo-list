import { Button } from "../Button";
import { TextInput } from "../TextInput";
import './todo-form.style.css';

export function ToDoForm({ onSubmit, defaultValue }) {
    return (
        <form className="todo-form" action={onSubmit}>
            <TextInput
                id="description"
                name="description"
                placeholder="Digite o item que deseja adicionar"
                required
                defaultValue={defaultValue}
            />
            <Button>{defaultValue ? 'Alterar item' : 'Salvar item'}</Button>
        </form>
    );
}
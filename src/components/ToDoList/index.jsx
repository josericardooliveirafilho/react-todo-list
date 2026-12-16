import './todo-list.style.css'

export function ToDoList ({ children, isEmpty }) {
    const styles = ['todo-list']

    if (isEmpty) {
        styles.push('empty')
    }

    return (
        <ul className={styles.join(' ')}>
            {children}
        </ul>
    )
}
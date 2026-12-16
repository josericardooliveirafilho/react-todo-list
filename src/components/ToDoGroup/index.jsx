import { SubHeading } from "../SubHeading";
import { ToDoItem } from "../ToDoItem";
import { ToDoList } from "../ToDoList";

export function ToDoGroup({ heading, todos }) {
    return (
        <>
            <SubHeading>{heading}</SubHeading>
            <ToDoList isEmpty={todos.length == 0}>
                {todos.map(function (t) {
                    return (
                        <ToDoItem
                            key={t.id}
                            item={t}
                        />
                    )
                })}
            </ToDoList>
        </>
    );
}
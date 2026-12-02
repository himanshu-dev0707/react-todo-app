function TodoItem (props) {
    return(
        <li className={props.completed?"completed":""}>
            <span onClick={props.onToggle}>{props.text}</span>
            <button onClick={props.onDelete}>❌</button>
        </li>
    );
}

export default TodoItem;
const TodoReducer = (state, action) => {
  switch (action.type) {
    case "SET_TODOS":
      //action = {type: "SET_TODOS", payload: res.data}
      return {
        ...state,
        todos: action.payload,
      };
    // محتوای داخل state == ...state

    case "FILTER_TODOS":
      return {
        ...state,
        todos: action.payload,
      };
    case "ADD_TODO":
      return {
        ...state,
        todos: [action.payload, ...state.todos],
      };
      // به اول لیست دیتا رو اضافه میکنه سپس مقدار های قبلی رو هم پاس میده
    case "UPDATE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, completed: action.payload.completed }
            : todo
        ),
      };
    case "REMOVE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };
    
    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default TodoReducer;

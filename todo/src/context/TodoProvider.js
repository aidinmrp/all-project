import { useCallback, useReducer } from "react"
import TodoContext from "./TodoContext"
import TodoReducer from "./TodoReducer"
import axios from "axios"
import Swal from "sweetalert2"

// مرحله 3
const TodoProvider = ({children}) => {

    const initialState = {
        todos: [],
        error : null
        
    }
    const[count , dispatch]  = useReducer(TodoReducer , initialState ) 
        ///[count , dispatch] === (state, action)
    const getTodos = useCallback(async () => {
        try {
            const res = await axios.get("https://jsonplaceholder.typicode.com/todos");
            dispatch({ type: "SET_TODOS", payload: res.data });
            dispatch({ type: "SET_ERROR", payload: null });
        } catch (err) {
            dispatch({ type: "SET_ERROR", payload: err.message });
            dispatch({ type: "SET_TODOS", payload: [] });
        }
    }, [])
    const filterTodos = async (count) => {
        try {
            const res = await axios.get(`https://jsonplaceholder.typicode.com/todos?_limit=${count}`);
            dispatch({ type: "FILTER_TODOS", payload: res.data });
            dispatch({ type: "SET_ERROR", payload: null });
        } catch (err) {
            dispatch({ type: "SET_ERROR", payload: err.message });
            dispatch({ type: "FILTER_TODOS", payload: [] });
        }
    }

    const addTodo = async (title) => {
        try {
            const res = await axios.post("https://jsonplaceholder.typicode.com/todos", {
                title: title,
                completed: false
            });
            
            dispatch({ type: "ADD_TODO", payload: res.data });
            dispatch({ type: "SET_ERROR", payload: null });
            Swal.fire({
                title: "Task added",
                icon: "success",
                showConfirmButton: false,
                //دکمه نمایش نمیده
                timerProgressBar: true,
                // تایمر رفتنشو نشون میده
                timer: 3000,
                toast: true,
                // جمع و جور ترش کرده
                position: 'top',
            });
        } catch (err) {
            dispatch({ type: "SET_ERROR", payload: err.message });
            dispatch({ type: "FILTER_TODOS", payload: [] });
            Swal.fire({
                title: "Error",
                icon: "Error",
                showConfirmButton: false,
                timerProgressBar: true,
                timer: 3000,
                toast: true,
                position: 'top',
            });
        }
    }
    const updateTodo = async (todo) => {
        try {
            const res = await axios.put(`https://jsonplaceholder.typicode.com/todos/${todo.id}`, {
                title: todo.title,
                completed: !todo.completed
            });
            
            dispatch({ type: "UPDATE_TODO", payload: res.data });
            dispatch({ type: "SET_ERROR", payload: null });
            Swal.fire({
                title: "Task updated",
                icon: "success",
                showConfirmButton: false,
                timerProgressBar: true,
                timer: 3000,
                toast: true,
                position: 'top',
            });
        } catch (err) {
            dispatch({ type: "SET_ERROR", payload: err.message });
            dispatch({ type: "FILTER_TODOS", payload: [] });
        }
    }
    const removeTodo = async (todoId) => {
        try {
            await axios.delete(`https://jsonplaceholder.typicode.com/todos/${todoId}`);
            dispatch({ type: "REMOVE_TODO", payload: todoId });
            dispatch({ type: "SET_ERROR", payload: null });
            Swal.fire({
                title: "Task deleted",
                icon: "warning",
                showConfirmButton: false,
                timerProgressBar: true,
                timer: 3000,
                toast: true,
                position: 'top',
            });
        } catch (err) {
            dispatch({ type: "SET_ERROR", payload: err.message });
            dispatch({ type: "FILTER_TODOS", payload: [] });
        }
    }
    

    // مقدار رو یک جا ذخیره میکنه و هر وقت اون ارایه بعدش تغییر کنه دوباره صدا زده میشه اگه نباشه یکبار اجرا میشه usecallback
    
    return(
        <TodoContext.Provider value={{...count , getTodos , filterTodos , addTodo  , updateTodo  , removeTodo}}>
{/* ارسال کنیم todos است و فرزند های todos که children هارو میتونیم به value */}
            {children}
        </TodoContext.Provider>
    )

    // <TodoProvider>
    //     <Todos/>
    // </TodoProvider>

    // هست app بین رو دریافت میکنیم که توی todo اون children با
    // رو اضافه کنیم todos میتونیم بجای این کار خود کامپونت


}

export default TodoProvider


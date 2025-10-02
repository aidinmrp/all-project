import { useContext, useState } from "react"
import TodoContext from "../../context/TodoContext";

const CreateTodo = () => {
    const[title , setTitle] = useState('')
    const [loading, setLoading] = useState(false);
    const { addTodo } = useContext(TodoContext);

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (title){
            setLoading(true)
            await addTodo(title)
            // صبر میکنه عملیات تموم شه بعد به خط بعد بره
            setLoading(false)
        }
    }
    return (
        <>
            <h4>Create Todo :</h4>
            <form onSubmit={(e) => handleSubmit(e)} className="row mt-3">
                <div className="col-md-6">
                    <input onChange={(e) => setTitle(e.target.value)} type="text" className="form-control" placeholder="Todo title ..." />
                    <div className="form-text text-danger">
                        {title ? ''  : "Title is required"}
                    </div>
                </div>
                <div className="col-auto">
                    <button type="submit" className="btn btn-dark">create</button>
                    {loading && <div className="spinner-border spinner-border-sm ms-2"></div>}
                </div>
            </form>
        </>
    )
}

export default CreateTodo;
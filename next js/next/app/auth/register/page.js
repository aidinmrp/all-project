'use client'
import { register } from "@/actions/auth"
import SubmitBtton from "@/components/SubmitButton"
import { useRouter } from "next/navigation"
import { useActionState, useEffect, useState} from "react"
import { toast } from "react-toastify"


export default function Register(){
    const [state , formAction ] = useActionState(register ,{})
    // و ابجکتی از اطلاعاتی که میخوایم نمایش بده رو میگیره server action 
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })
    const [passwordChecks, setPasswordChecks] = useState({
        hasLetter: false,
        hasNumber: false,
        hasSymbol: false,
        isLongEnough: false
    })
    const router  = useRouter();
    const [nameError, setNameError] = useState(false)
    const [emailError, setEmailError] = useState(false)
    const [passwordError, setPasswordError] = useState(false)
    const [confirmPasswordError, setConfirmPasswordError] = useState(false)
    const [showPasswordChecks, setShowPasswordChecks] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prevState => ({
            ...prevState,
            [name]: value
            
        }))
        
        if (name === 'name') {
            setNameError(value.trim() === '')
        }
        if (name === 'email') {
            setEmailError(value.trim() === '')
        }
        if (name === 'password') {
            setPasswordError(value.trim() === '')
        }
        if (name === 'confirmPassword') {
            setConfirmPasswordError(value.trim() === '')
        }
    }

    
    const CheckItem = ({ label, isValid }) => (
        <div className="d-flex align-items-center gap-2 small text-muted">
            <div style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: isValid ? 'green' : '#ccc'
            }} />
            <span>{label}</span>
        </div>
    );
    

    useEffect(() => {
        if (state?.error) {
            toast.error(state.error)
        }if (state?.success) {
            toast.success(state?.success)
            router.push('/auth/login')

            setFormData({
                name: '',
                email: '',
                password: '',
                confirmPassword: ''

            })
        }
    }, [state])
       

    
    useEffect(() => {
        const hasLetter = /[a-zA-Z]/.test(formData.password)
        const hasNumber = /\d/.test(formData.password)
        const hasSymbol = /[^\w\s]/.test(formData.password)
        const isLongEnough = formData.password.length >= 10

        setPasswordChecks({
            hasLetter,
            hasNumber,
            hasSymbol,
            isLongEnough
        })
        setShowPasswordChecks(formData.password.length > 0)
    }, [formData.password])

    const toggleShowPassword = () => {
        setShowPassword(prev => !prev)
    }
    
    
    return (
        <div className="container">
            <div className="row justify-content-center mt-5">
                <div className="col-md-4">
                    <form action={formAction}  >
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label ">Name</label>
                            <input  name="name" type="text" id="name" value={formData.name} onChange={handleInputChange}  className={`form-control ${nameError && !formData.name ? 'border-danger shadow-none focus-ring-red' : ''}`}/>
                             {/* حتما باید براشون بزاریم تا تو اکشن بیاد name */}
                             
                             { nameError && !formData.name && !state?.errorName &&   <small className="text-danger">Name is required</small>}
                             {state?.errorName && !formData.name && <small className="text-danger">{state.errorName}</small>}
                             
                        </div>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email address</label>
                            <input name="email"  type="text" id="email" value={formData.email} onChange={handleInputChange}  className={`form-control ${emailError && !formData.email ? 'border-danger shadow-none focus-ring-red' : ''}`} />
                            {emailError && !formData.email && !state?.errorEmail && <small className="text-danger">Email is required</small>}
                            {state?.errorEmail &&  !formData.email &&  <small className="text-danger">{(state.errorEmail === 'The email field is required.')? 'Email is required' : ''}</small>}
                            {state?.errorEmail &&  <small className="text-danger">{(state.errorEmail  === 'The email field is required.' )? '' : state.errorEmail  }</small>}
                            
                        </div>
                        <div className="mb-1 position-relative">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input name="password"  type={showPassword ? 'text' : 'password'}  id="password" value={formData.password} onChange={handleInputChange}   className={`form-control ${passwordError && !formData.password ? 'border-danger shadow-none focus-ring-red' : ''}`} />
                            {passwordError && !formData.password && !state?.errorPass && <small className="text-danger">Password is required</small>}
                            {state?.errorPass && !formData.password && <small className="text-danger">{state.errorPass}</small>}
                            <i style={{top:'48px'}} className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'} position-absolute end-0 translate-middle-y pe-3 cursor-pointer`} onClick={toggleShowPassword}></i>
                        </div>

                        {showPasswordChecks && (
                            <div className="mt-2">
                                <CheckItem label="1 letter" isValid={passwordChecks.hasLetter} />
                                <CheckItem label="1 number" isValid={passwordChecks.hasNumber} />
                                <CheckItem label="1 special character (e.g. @ ? ! &)" isValid={passwordChecks.hasSymbol} />
                                <CheckItem label="10 characters" isValid={passwordChecks.isLongEnough} />
                             </div>
)}

                        <div className="mb-3 mt-3">
                            <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                            <input name="confirmPassword" type={showPassword ? 'text' : 'password'} id="confirmPassword" value={formData.confirmPassword}  onChange={handleInputChange}    className={`form-control ${confirmPasswordError && !formData.confirmPassword ? 'border-danger shadow-none focus-ring-red' : ''}`} />
                            {confirmPasswordError && !formData.errorConfirmPass &&  !state?.errorConfirmPass &&<small className="text-danger">Confirm Password is required</small>}
                            {state?.errorConfirmPass && !formData.confirmPassword && <small className="text-danger">{state.errorConfirmPass}</small>}
                        </div>
                        <SubmitBtton title={'Register'}/>
                    </form>
                </div>
            </div>
        </div>
    )
}





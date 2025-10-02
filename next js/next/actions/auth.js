"use server";

import { cookies } from "next/headers";

async function register(state, formData) {


  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  const errors = {};
  if (!name) {
    errors.errorName = "Name is required";
  }

  if (!password) {
    errors.errorPass = "Password is required";
  }

  if (!confirmPassword) {
    errors.errorConfirmPass = "Confirm Password is required";
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(email)) {
    errors.errorEmail = "Incorrect Email example@email.com";
  }
  const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[^\w\s]).{10,}$/;
  if (!passwordRegex.test(password)) {
    errors.error =
      "Password is not strong";
  }
  if (password !== confirmPassword) {
    errors.error = "Passwords do not match";
  }

  if (Object.keys(errors).length > 0) {
    return errors;
  }
  
  const res = await fetch('http://localhost:8000/api/register' , {
    method : 'POST',
    cache: "no-store",
    headers : { 'Content-Type': 'application/json'},
    body : JSON.stringify({
    name : name,
    email : email ,
    password : password,
    c_password : confirmPassword
    })
  })

  const data = await res.json();
  // console.log(data);
  
  if (data.email) {
    errors.errorEmail = data.email[0];
  }

  if (Object.keys(errors).length > 0) {
    return errors;
  }

  if (res.ok) {
    return {
      success: "You are registered",
    };
  }
}

async function login(state, formData) {

  const email = formData.get("email");
  const password = formData.get("password");

  const errors = {};

  if (!password || !email) {
    errors.error = "Password and Email is required";
  }

  
  const res = await fetch('http://localhost:8000/api/login' , {
    method : 'POST',
    cache: "no-store",
    headers : { 'Content-Type': 'application/json'},
    body : JSON.stringify({
    email : email ,
    password : password,
    })
  })

  const data = await res.json();
  // console.log(data);
  
  if (data.user) {
    errors.error = data.user[0];
  }
  if (data.password) {
    errors.error = data.password[0];
  }
 

  if (res.ok) {
    (await cookies()).set({
      name : 'token',
      value : data.token,
      httpOnly : true
    })
    return {
      success: "You are logged",
      user : data.user
    };
  }else{
    return errors
  }
}


async function me (){
  
  const cookieStore = await cookies()
  const token = cookieStore.get('token')
  
  
  if(!token ){
    return{
      error: 'Not Authorized'
    }
  }
  const res = await fetch('http://localhost:8000/api/me' , {
    cache: "no-store",
    method: 'GET',
    headers : {
      'Authorization' : `Bearer ${token.value}`,
      'Accept' : 'application/json'
    }
  })
  const data = await res.json()
  if (res.ok){
    return{
      user: data.user
    } 
  }else{
    return{
      error : 'User forbidden'
    }
  }
  
  
}


async function logout (){
  const cookieStore = await cookies()
  const token = cookieStore.get('token')
  

  const res = await fetch('http://localhost:8000/api/logout' , {
    cache: "no-store",
    method: 'POST',
    headers : {
      'Authorization' : `Bearer ${token.value}`,
      'Accept' : 'application/json'
    }
  })
  const data = await res.json()
  if (res.ok){
    cookieStore.delete('token')
    return{
      success: 'you are logged out'
    } 
  }else{
    return{
      error : data.error
    }
  }
  
  
}
export { register , login , me , logout };

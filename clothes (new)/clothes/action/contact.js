'use server'

import { postFetch } from "@/utils/fetch"


async function create(state , formData){
    const name = formData.get('name')
    const email = formData.get('email')
    const subject = formData.get('subject')
    const text = formData.get('text')
    

    const data = await postFetch('/contact-us', { name, email, subject, text });

    if (data.status === 'success') {
        return {
            status: data.status,
            message: 'درخواست شما ثبت شد',
        }
    }
    
}

export {create}
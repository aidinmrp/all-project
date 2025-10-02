const getFetch = async (url) =>{
    const res = await fetch(`http://localhost:8000/api${url}` , {
        cache : "no-store",
        headers:{
            'Content-Type' : 'application/json',
            'Accept' : 'application/json'
        }
        // جواب و درخواست به صورت جیسونی است 
    })

    if (res.ok) {
        const data = await res.json()
        return data.data
        // data داخل کل ابجکتی که بر میگردونه ی قسمت داره به نام
    }else{
        throw new Error(`مشکل در دریافت کد : ${res.status}`)
    }
}

const postFetch =  async (url , body) =>{
    
    const res = await fetch(`http://localhost:8000/api${url}`,{
        cache: 'no-store',
        method : 'POST' ,
        headers:{
            'Content-Type': 'application/json',
            'Accept' : 'application/json',
        },
        body: JSON.stringify(body)
    })
    return await res.json();
}
export {getFetch , postFetch}
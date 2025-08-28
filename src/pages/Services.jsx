import axios from "axios"
import { useEffect, useState } from "react"

export default function Services(){
    const [data,setData] = useState([])


    // async function fetchApi(){
    //     let response = await fetch("http://localhost:4500/find-user")
    //     // console.log(response)
    //     let datason = await response.json()
    //     // console.log(datason);
        
    //     setData(datason)
    // }
//using axios
    const fetchApi = async () => {
        let response =await axios.get('http://localhost:4500/find-user')
        const dataa = response.data
        console.log(dataa)
        setData(dataa)
    }


    useEffect(()=>{
        fetchApi()
    },[])
    return (
        <>
            <div className="Container">
                <div className="row text-center">
                    <div className="col">
                        <h1>Services</h1>
                        {data.map((user)=>(
                            <div className="row justify-content-center" key={user._id}>
                                <div className="col-6 border rounded my-3 py-2">
                                    <h3>ID: {user._id}</h3>
                                    <h3>Name: {user.name}</h3>
                                    <h3>Email: {user.email}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}
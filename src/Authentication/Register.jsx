import axios from "axios"
import { useState } from "react";
import { useServerContext } from "../ApiContext/Server";
export default function Register() {
    const serverUrl = useServerContext()
    const [formData, setFormdata] = useState({
        username: "",
        password: ''
    })
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormdata(prev => ({ ...prev, [name]: value }))
    }
    const register = (e) => {
        e.preventDefault()
        axios.post(`${serverUrl}/admin/register`, { username: formData.username, password: formData.password });
        alert("Data saved!!!")
        console.log(formData)
    }
    return (
        <>
            <form onSubmit={register}>
                <input type="text" name="username" value={formData.username} onChange={handleChange} />
                <input type="password" name="password" value={formData.password} onChange={handleChange} />
                <input type="submit" />
            </form>
        </>
    )
}
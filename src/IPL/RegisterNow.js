import { useState } from "react";

function RegisterNow() {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        date: ''

    });
    // const[displayText,setDisplayText]=useState('')

    const onFormSubmit = (event) => {
        alert("Booking Successfull");
        event.preventDefault();
    }

    const changeState = (event) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }

    return (<div align="center">
        <form onSubmit={onFormSubmit}>
            <h2>Register</h2>
            <label>Name: </label>
            <input type="text" name="name" value={formData.name} onChange={changeState} />
            <label>Age: </label>
            <input type="number" name="age" maxLength={100} value={formData.age} onChange={changeState} />
            <label>Date: </label>
            <input type="date" name="date" value={formData.date} onChange={changeState} />
            <button type="submit">Book</button>&nbsp;
            <button type="button">Cancel</button>
        </form>
    </div>)
}
export default RegisterNow;
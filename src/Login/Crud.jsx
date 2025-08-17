import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Crud() {

    const navigate = useNavigate();

    const [data, setData] = useState({
        name: "",
        surname: "",
        email: "",
        city: ""
    })

    function handleChange(e) {
        setData({ ...data, [e.target.id]: e.target.value })
    }
    // console.log(data);

    function handleSubmit() {

        axios.post("https://685e75b27b57aebd2af9842f.mockapi.io/crud/Shose", data)
            .then((res) => {
                console.log(res.data);
            })

        setData({
            name: "",
            surname: "",
            email: "",
            city: ""
        })

        navigate("/admin/read");
    };

    return (
        <div>
            <center>
                <div className="col-lg-6">
                    <div class="form-group mb-2">
                        <label for="exampleInputEmail1">Name </label>
                        <input onChange={(e) => handleChange(e)} type="email" class="form-control" id='name' />
                    </div>
                    <div class="form-group mb-2">
                        <label for="exampleInputEmail1"> SurName </label>
                        <input onChange={(e) => handleChange(e)} type="email" class="form-control" id='surname' />
                    </div>
                    <div class="form-group mb-2">
                        <label for="exampleInputEmail1">Email </label>
                        <input onChange={(e) => handleChange(e)} type="email" class="form-control" id='email' />
                    </div>
                    <div class="form-group mb-2">
                        <label for="exampleInputEmail1">City </label>
                        <input onChange={(e) => handleChange(e)} type="email" class="form-control" id='city' />
                    </div>
                    <button onClick={(e) => handleSubmit(e)} type="submit" class="btn btn-primary">Submit</button>
                </div>
            </center>
        </div>
    )
}

export default Crud

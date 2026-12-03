import React, { useState, type SubmitEvent } from 'react';

const UserRegistrationForm = () => {
    const [formData, setFormData] = useState({});
    const [errors, setError] = useState(false);
    const [success, setSuccess] = useState(false);


    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

    }

    return <>
        <h1>User Registration</h1>
        <form>

        </form>
    </>
}
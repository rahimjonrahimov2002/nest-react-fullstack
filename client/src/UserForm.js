import React, { useState } from "react";
import { createUser } from "./api";

function UserForm() {
    const [name, setName] = useState('');
    const [bio, setBio] = useState('');
    const [age, setAge] = useState('');
    const [createdUser, setCreatedUser] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newUser = await createUser({
            name: name,
            age: Number(age),
            bio: bio
        });

        setCreatedUser(newUser);

        setName('');
        setAge('');
        setBio('');
    };
    return (
        <div>
            <h2>Create New User</h2>
            <form onSubmit={handleSubmit}>

                <input type="text" placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)} />

                <input type="number" placeholder="Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)} />

                <input type="text" placeholder="Bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)} />


                <button type="submit">Create User</button>
            </form>

            {createdUser && (
                <div>
                    <h3>User Created</h3>
                    <p>ID: {createdUser._id}</p>
                    <p>Name: {createdUser.name}</p>
                    <p>Age: {createdUser.age}</p>
                    <p>Bio: {createdUser.bio}</p>
                </div>
            )}
        </div>
    );
}
export default UserForm;
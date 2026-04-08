import { useState } from "react";

function EditProfile() {

    const styles = {
        container: {
            width: "400px",
            margin: "50px auto",
            padding: "20px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            textAlign: "center",
        },
        form: {
            display: "flex",
            flexDirection: "column",
        },
        input: {
            margin: "10px 0",
            padding: "10px",
            fontSize: "16px",
        },
        textarea: {
            margin: "10px 0",
            padding: "10px",
            fontSize: "16px",
        },
        button: {
            padding: "10px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            cursor: "pointer",
        },
    };


    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        bio: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // handle submit
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Updated Data:", formData);

    };

    return (
        <div style={styles.container}>
            <h2>Edit Profile</h2>

            <form onSubmit={handleSubmit} style={styles.form}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                    style={styles.input}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    style={styles.input}
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Enter Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    style={styles.input}
                />

                <textarea
                    name="bio"
                    placeholder="Enter Bio"
                    value={formData.bio}
                    onChange={handleChange}
                    style={styles.textarea}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="New Password"
                    value={formData.password}
                    onChange={handleChange}
                    style={styles.input}
                />

                <button type="submit" style={styles.button}>
                    Update Profile
                </button>

            </form>
        </div>
    );
}

export default EditProfile;

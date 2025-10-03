import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Typography, Box } from "@mui/material";

function AddUser() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Nuk i keni plotësuar të gjitha kolonat!");
      return;
    }

    const newUser = {
      id: Date.now(),
      name, email, phone, website,
      company: { name: "Local User" },
      address: { street, city },
    };

    let localUsers = JSON.parse(localStorage.getItem("users")) || [];
    localUsers.unshift(newUser);
    localStorage.setItem("users", JSON.stringify(localUsers));

    navigate("/");
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Shto Përdorues të Ri</Typography>
      <form onSubmit={handleSubmit}>
        <TextField label="Name" fullWidth margin="normal" value={name} onChange={e => setName(e.target.value)} required />
        <TextField label="Email" fullWidth margin="normal" value={email} onChange={e => setEmail(e.target.value)} required />
        <TextField label="Phone" fullWidth margin="normal" value={phone} onChange={e => setPhone(e.target.value)} />
        <TextField label="Website" fullWidth margin="normal" value={website} onChange={e => setWebsite(e.target.value)} />
        <TextField label="Street" fullWidth margin="normal" value={street} onChange={e => setStreet(e.target.value)} />
        <TextField label="City" fullWidth margin="normal" value={city} onChange={e => setCity(e.target.value)} />
        <Button type="submit" variant="contained" color="primary" sx={{ marginTop: 2 }}>Shto Përdorues</Button>
      </form>
    </Box>
  );
}

export default AddUser;
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { TextField, Button, Typography, Box } from "@mui/material";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const localUsers = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = localUsers.find(u => u.id === parseInt(id));
    if (foundUser) {
      setUser(foundUser);
    }
  }, [id]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const localUsers = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = localUsers.map(u => (u.id === user.id ? user : u));
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    navigate("/");
  };

  if (!user) return <Typography variant="h6">Përdoruesi nuk u gjet.</Typography>;

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Ndrysho Përdoruesin</Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Name"
          name="name"
          fullWidth
          margin="normal"
          value={user.name}
          onChange={handleChange}
          required
        />
        <TextField
          label="Email"
          name="email"
          fullWidth
          margin="normal"
          value={user.email}
          onChange={handleChange}
          required
        />
        <TextField
          label="Phone"
          name="phone"
          fullWidth
          margin="normal"
          value={user.phone}
          onChange={handleChange}
        />
        <TextField
          label="Website"
          name="website"
          fullWidth
          margin="normal"
          value={user.website}
          onChange={handleChange}
        />
        <TextField
          label="Street"
          name="street"
          fullWidth
          margin="normal"
          value={user.address?.street || ""}
          onChange={(e) => setUser({ ...user, address: { ...user.address, street: e.target.value } })}
        />
        <TextField
          label="City"
          name="city"
          fullWidth
          margin="normal"
          value={user.address?.city || ""}
          onChange={(e) => setUser({ ...user, address: { ...user.address, city: e.target.value } })}
        />
        <Button type="submit" variant="contained" color="primary" sx={{ marginTop: 2 }}>
          Ruaj Ndryshimet
        </Button>
      </form>
    </Box>
  );
}

export default EditUser;
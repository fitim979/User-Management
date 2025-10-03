import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TextField, Button, Card, CardContent, CardActions, Typography, Grid } from "@mui/material";

function UserList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const localUsers = JSON.parse(localStorage.getItem("users")) || [];
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers([...localUsers, ...data]));
  }, []);

  const filteredUsers = users.filter(
    u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm("A jeni i sigurt që dëshironi ta fshini këtë përdorues?")) {
      const updatedUsers = users.filter(u => u.id !== id);
      setUsers(updatedUsers);
      const localUsers = JSON.parse(localStorage.getItem("users")) || [];
      const updatedLocal = localUsers.filter(u => u.id !== id);
      localStorage.setItem("users", JSON.stringify(updatedLocal));
    }
  };

  return (
    <div>
      <Typography variant="h4" gutterBottom>Lista e Përdoruesve</Typography>
      <TextField
        label="Kërko"
        variant="outlined"
        fullWidth
        sx={{ marginBottom: 2 }}
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <Grid container spacing={2}>
        {filteredUsers.map(user => (
          <Grid item xs={12} md={6} lg={4} key={user.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{user.name}</Typography>
                <Typography variant="body2">{user.email}</Typography>
                <Typography variant="body2" color="text.secondary">{user.company?.name}</Typography>
              </CardContent>
              <CardActions>
                <Button size="small" component={Link} to={`/user/${user.id}`}>Detajet</Button>
                <Button size="small" onClick={() => navigate(`/edit/${user.id}`)}>Edito</Button>
                <Button size="small" color="error" onClick={() => handleDelete(user.id)}>Fshij</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default UserList;
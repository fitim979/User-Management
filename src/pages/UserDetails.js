import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Card, CardContent, Typography, Button, Box } from "@mui/material";

function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const localUsers = JSON.parse(localStorage.getItem("users")) || [];
    const allUsers = [...localUsers];
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((apiUsers) => {
        const merged = [...localUsers, ...apiUsers];
        const foundUser = merged.find((u) => u.id === parseInt(id));
        setUser(foundUser);
      });
  }, [id]);

  if (!user)
    return <Typography variant="h6">Përdoruesi nuk u gjet.</Typography>;

  return (
    <Box display="flex" justifyContent="center" mt={4}>
      <Card sx={{ maxWidth: 500, p: 2 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            {user.name}
          </Typography>
          <Typography variant="body1">
            <b>Email:</b> {user.email}
          </Typography>
          <Typography variant="body1">
            <b>Phone:</b> {user.phone}
          </Typography>
          <Typography variant="body1">
            <b>Website:</b> {user.website}
          </Typography>
          <Typography variant="body1">
            <b>Company:</b> {user.company?.name}
          </Typography>
          <Typography variant="body1">
            <b>Address:</b> {user.address?.street}, {user.address?.city}
          </Typography>
        </CardContent>
        <Button variant="contained" onClick={() => navigate("/")}>
          Kthehu te Lista
        </Button>
      </Card>
    </Box>
  );
}

export default UserDetails;

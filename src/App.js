import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UserList from "./pages/UserList";
import UserDetails from "./pages/UserDetails";
import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";

function App() {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Menaxhimi i perdorueseve
          </Typography>
          <Button color="inherit" component={Link} to="/">Perdoruesit</Button>
          <Button color="inherit" component={Link} to="/add">Shto perdoruesin</Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ marginTop: 3 }}>
        <Routes>
          <Route path='/' element={<UserList />}/>
          <Route path='/user/:id' element={<UserDetails />}/>
          <Route path='/add' element={<AddUser />}/>
          <Route path="/edit/:id" element={<EditUser />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;

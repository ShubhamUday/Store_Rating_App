import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Typography, Grid, Paper, TextField, Button, MenuItem, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, } from "@mui/material";
import api from "../../../api/axios";
import Layout from "../../../component/Layout/Layout";

const AdminDashboard = () => {
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "user",
  });

  const [filteredUsers, setFilteredUsers] = useState([]);
  const [userFilter, setUserFilter] = useState({
    name: "",
    email: "",
    address: "",
    role: "",
  });

  {/* Fetch Stats */ }
  const fetchStats = async () => {
    const res = await api.get("/admin/dashboard");
    setStats({
      users: res.data.total_users,
      stores: res.data.total_stores,
      ratings: res.data.total_ratings,
    });
  };

  {/* Fetch User */ }
  const fetchUsers = async () => {
    const res = await api.get("/admin/users");
    setUsers(res.data);
    setFilteredUsers(res.data);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/add-user", form);
      fetchUsers();
      setForm({ name: "", email: "", password: "", address: "", role: "user" });
    } catch (err) {
      alert("Error adding user");
    }
  };

  {/* Filter handler */ }
  const handleFilterChange = (field, value) => {
    const updatedFilter = { ...userFilter, [field]: value };
    setUserFilter(updatedFilter);

    const filtered = users.filter(
      (user) =>
        (updatedFilter.name === "" ||
          user.name.toLowerCase().includes(updatedFilter.name.toLowerCase())) &&
        (updatedFilter.email === "" ||
          user.email
            .toLowerCase()
            .includes(updatedFilter.email.toLowerCase())) &&
        (updatedFilter.address === "" ||
          user.address
            .toLowerCase()
            .includes(updatedFilter.address.toLowerCase())) &&
        (updatedFilter.role === "" || user.role === updatedFilter.role)
    );

    setFilteredUsers(filtered);
  };

  useEffect(() => {
    fetchStats();
    fetchUsers();
  }, []);

  // console.log("all users", users);

  return (
    <>
        <Container sx={{ mt: 4 }}>

          {/* Stats */}
          <Grid container spacing={3} mb={4} >
            <Grid size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 2, textAlign: "center" }}>
                <Typography variant="h6">Total Users</Typography>
                <Typography variant="h5">{stats.users}</Typography>
              </Paper>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 2, textAlign: "center" }}>
                <Typography variant="h6">Total Stores</Typography>
                <Typography variant="h5">{stats.stores}</Typography>
              </Paper>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 2, textAlign: "center" }}>
                <Typography variant="h6">Total Ratings</Typography>
                <Typography variant="h5">{stats.ratings}</Typography>
              </Paper>
            </Grid>
          </Grid>

          {/* Search & Filter */}
          <Paper sx={{ p: 2, mb: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              Filter Users
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Name"
                  fullWidth
                  value={userFilter.name}
                  onChange={(e) => handleFilterChange("name", e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Email"
                  fullWidth
                  value={userFilter.email}
                  onChange={(e) => handleFilterChange("email", e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Address"
                  fullWidth
                  value={userFilter.address}
                  onChange={(e) =>
                    handleFilterChange("address", e.target.value)
                  }
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  label="Role"
                  select
                  fullWidth
                  value={userFilter.role}
                  onChange={(e) => handleFilterChange("role", e.target.value)}
                >
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="user">User</MenuItem>
                  <MenuItem value="store_owner">Store Owner</MenuItem>
                </TextField>
              </Grid>
            </Grid>
          </Paper>

          {/* Users List Table */}
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              User List
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Address</TableCell>
                    <TableCell>Role</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.address}</TableCell>
                      <TableCell>{user.role}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

        </Container>
    </>
  );
};

export default AdminDashboard;

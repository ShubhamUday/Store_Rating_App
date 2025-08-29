import React, { useEffect, useState } from "react";
import Layout from "../../../component/Layout/Layout";
import { Box, Button, Container, Grid, MenuItem, Paper, TextField, Typography, } from "@mui/material";


import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useAuth } from "../../../context/AuthContext";

const AddUserModal = () => {
    const { token } = useAuth();

    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "user",
    });

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleAddUser = async (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            setMessage(null)
            await api.post("/admin/add-user", form);
            //   fetchUsers();
            setMessage({ type: "success", text: res.data.message });
            setForm({ name: "", email: "", password: "", address: "", role: "user" });
        } catch (err) {
            alert("Error adding user");
            setMessage({
                type: "error",
                text: err.response?.data?.error || "Add User failed",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <Container maxWidth="sm" sx={{ m: 2 }}>
            <React.Fragment>
                <Button sx={{ m: 0 }} variant="outlined" onClick={handleClickOpen}> Add User </Button>

                <Dialog open={open} onClose={handleClose}>
                    <DialogTitle>Add New User</DialogTitle>
                    <DialogContent dividers>
                        <Box id='add-user' component="form" onSubmit={handleAddUser} sx={{ maxWidth: 400, mx: "auto" }} >
                            <TextField
                                fullWidth
                                label="Name"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                margin="normal"
                                required
                            />
                            <TextField
                                fullWidth
                                label="Email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                margin="normal"
                            />
                            <TextField
                                fullWidth
                                label="Password"
                                type="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                required
                                margin="normal"
                            />
                            <TextField
                                fullWidth
                                label="Address"
                                name="address"
                                value={form.address}
                                onChange={handleChange}
                                required
                                margin="normal"
                            />
                            <TextField
                                select
                                fullWidth
                                label="Role"
                                name="role"
                                value={form.role}
                                onChange={handleChange}
                                margin="normal"
                            >
                                <MenuItem value="user">Normal User</MenuItem>
                                <MenuItem value="admin">Admin</MenuItem>
                                <MenuItem value="store_owner">Store Owner</MenuItem>
                            </TextField>
                        </Box>
                    </DialogContent>
                    <DialogActions>
                        <Button sx={{ mt: 2 }} onClick={handleClose} variant='contained'>Cancel</Button>
                        <Button type="submit" form="add-user"
                            variant="contained"
                            color="primary"
                            sx={{ mt: 2 }}
                            disabled={loading}>
                            {loading ? "Adding..." : "Add User"}
                        </Button>
                    </DialogActions>
                </Dialog>
            </React.Fragment>
        </Container>
    )
}

export default AddUserModal
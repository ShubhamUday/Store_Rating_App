import React, { useState } from 'react';
import { TextField, Button, Box, Typography } from "@mui/material";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

export default function UpdatePasswordModal() {
    const [open, setOpen] = useState(false);
    const { token } = useAuth();

    const [form, setForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.newPassword !== form.confirmPassword) {
            return setMessage({ type: "error", text: "Passwords do not match" });
        }

        try {
            setLoading(true);
            setMessage(null);

            const res = await api.put("/user/update-password",
                {
                    currentPassword: form.currentPassword,
                    newPassword: form.newPassword,
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setMessage({ type: "success", text: res.data.message });
            setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
        } catch (err) {
            setMessage({
                type: "error",
                text: err.response?.data?.error || "Password update failed",
            });
        } finally {
            setLoading(false);
            handleClose()
        }
    };

    return (
        <React.Fragment>
            <Button variant="outlined" onClick={handleClickOpen}>
                Update Password
            </Button>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Update Password</DialogTitle>
                <DialogContent>
                    <Box id='update-password' component="form" onSubmit={handleSubmit} sx={{ maxWidth: 400, mx: "auto" }}>

                        <TextField
                            label="Current Password"
                            type="password"
                            name="currentPassword"
                            value={form.currentPassword}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            required
                        />

                        <TextField
                            label="New Password"
                            type="password"
                            name="newPassword"
                            value={form.newPassword}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            required
                        />

                        <TextField
                            label="Confirm New Password"
                            type="password"
                            name="confirmPassword"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            fullWidth
                            margin="normal"
                            required
                        />

                        {message && (
                            <Typography
                                variant="body2"
                                sx={{ color: message.type === "error" ? "red" : "green", mt: 1 }}
                            >
                                {message.text}
                            </Typography>
                        )}

                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button sx={{ mt: 2 }} onClick={handleClose} variant='contained'>Cancel</Button>
                    <Button type="submit" form="update-password"
                        variant="contained"
                        color="primary"
                        sx={{ mt: 2 }}
                        disabled={loading}>
                        {loading ? "Updating..." : "Update Password"}
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}

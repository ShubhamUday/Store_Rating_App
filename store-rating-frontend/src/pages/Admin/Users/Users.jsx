import React, { useEffect, useState } from "react";
import Layout from "../../../component/Layout/Layout";
import { Button, Grid, MenuItem, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography, } from "@mui/material";

import api from '../../../api/axios'
import AddUserModal from "./AddUserModal";

const Users = () => {
    const [allUsers, setAllUsers] = useState([])

    {/* Fetch User */ }
    const fetchUsers = async () => {
        const res = await api.get("/admin/users");
        setAllUsers(res.data);
    };

    useEffect(() => {
        fetchUsers()
    }, [])

    // console.log("All Users ", allUsers)

    return (
        <>
                {/* Add Users */}
                <AddUserModal />

                {/* Users Table */}
                <Paper sx={{ p: 2, m: 2 }}>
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
                                {allUsers.map((user) => (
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

        </>
    );
};

export default Users;

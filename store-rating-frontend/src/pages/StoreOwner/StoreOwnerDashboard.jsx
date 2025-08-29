import React, { useEffect, useState } from 'react'
import { Container } from '@mui/material'
import { Box, Typography, Card, CardContent, CircularProgress, Alert, Grid, } from "@mui/material";
import axios from "axios";

import LogoutButton from '../../component/Logout'
import UpdatePasswordModal from '../../component/UpdatePassword/UpdatePasswordModal'
import AverageRating from './AverageRating'
import { useAuth } from '../../context/AuthContext'
import api from '../../api/axios';

const StoreOwnerDashboard = () => {
    const { token, user } = useAuth();

    const [owner, setOwner] = useState(null);
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
        const fetchOwnerStores = async () => {
            try {
                setLoading(true);
                const res = await api.get(`/store-owner/${user.id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`, // if your API is protected
                        },
                    }
                );
                setOwner(res.data.owner);
                setStores(res.data.stores);
            } catch (err) {
                setError(err.response?.data?.message || "Failed to fetch stores");
            } finally {
                setLoading(false);
            }
        };

        if (user.id) fetchOwnerStores();
    }, [user.id, token]);

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" mt={4}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Alert severity="error" sx={{ m: 2 }}>
                {error}
            </Alert>
        );
    }

    // console.log("owner user", user)
    // console.log("owner user usestate", owner)
    // console.log("response all stores", stores)

    return (
        <Container sx={{ m: 3 }}>

            <LogoutButton />
            <UpdatePasswordModal />

            {/* <AverageRating storeId={storeId} token={token} /> */}

            <Box p={3}>
                {/* Owner Details */}
                {owner && (
                    <Box mb={3}>
                        <Typography variant="h5" gutterBottom>
                            Owner: {owner.name}
                        </Typography>
                        <Typography variant="body1">Email: {owner.email}</Typography>
                        <Typography variant="body1">Address: {owner.address}</Typography>
                        {/* <Typography variant="body2" color="text.secondary">
                            Role: {owner.role}
                        </Typography> */}
                    </Box>
                )}

                {/* Stores List */}
                <Typography variant="h6" gutterBottom>
                    Stores
                </Typography>
                <Grid container spacing={2}>
                    {stores.map((store) => (
                        <Grid size={{xs:12, md:6}}  key={store.id}>
                            <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
                                <CardContent>
                                    <Typography variant="h6">{store.name}</Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {store.email}
                                    </Typography>
                                    <Typography variant="body1">{store.address}</Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        Created At: {new Date(store.created_at).toLocaleDateString()}
                                    </Typography>
                                </CardContent>
                            </Card>
                            <AverageRating storeId={store.id} token={token} />
                        </Grid>
                    ))}
                </Grid>
            </Box>


        </Container>
    )
}

export default StoreOwnerDashboard
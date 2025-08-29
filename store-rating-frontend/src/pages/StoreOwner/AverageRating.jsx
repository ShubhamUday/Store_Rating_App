import React, { useEffect, useState } from "react";
import { Box, Typography, CircularProgress, Rating, Alert } from "@mui/material";
import api from '../../api/axios';

const AverageRating = ({ storeId, token }) => {
    const [avgRating, setAvgRating] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAverageRating = async () => {
            try {
                setLoading(true);
                const res = await api.get(`rating/average/${storeId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                // console.log("resp average", res.data)
                setAvgRating(res.data);
            } catch (err) {
                setError(err.response?.data?.message || "Failed to fetch average rating");
            } finally {
                setLoading(false);
            }
        };

        if (storeId) fetchAverageRating();
    }, [storeId, token]);

    if (loading) {
        return (
            <Box display="flex" alignItems="center" justifyContent="center" p={2}>
                <CircularProgress size={24} />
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

    // console.log("average rating", avgRating)

    return (
        <Box display="flex" alignItems="center" gap={1} p={2}>
            <Typography variant="h6">Average Rating:</Typography>
            <Rating
                name="average-rating"
                value={avgRating?.average_rating || 0}
                precision={0.5}
                readOnly
            />
            <Typography variant="body1">
                ({avgRating?.average_rating?.toFixed(1) || "0.0"})
            </Typography>
            <Typography variant="body2" color="text.secondary">
                {avgRating?.total_ratings} ratings
            </Typography>
        </Box>
    );
};

export default AverageRating;

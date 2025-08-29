import React, { useEffect, useState } from "react";
import { Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Rating, } from "@mui/material";
import AddStore from "./AddStore";
import Layout from "../../../component/Layout/Layout";
import api from "../../../api/axios";

const Stores = () => {
  const [allStores, setAllStores] = useState([]);
  const [averageRatings, setAverageRatings] = useState({});

  {/* Fetch All Stores */}
  const fetchAllStores = async () => {
    const res = await api.get("/store/");
    setAllStores(res.data);
  };

  { /* Fetch Average Ratings */}
  const fetchAverageRatings = async () => {
    const res = await api.get("/rating/average");
    const avgMap = {};
    res.data.forEach((r) => {
      avgMap[r.store_id] = {
        average: r.average_rating,
        total: r.total_ratings,
      };
    });
    setAverageRatings(avgMap);
  };

  useEffect(() => {
    fetchAllStores();
    fetchAverageRatings();
  }, []);

  // console.log("All Stores", allStores);
  // console.log("All Stores average rating", averageRatings);

  return (
    <>
        <AddStore fetchAllStores={fetchAllStores} />

        <Paper sx={{ p: 2, m: 2 }}>
          <Typography variant="h6" gutterBottom>
            Store List
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Address</TableCell>
                  <TableCell>Avegare Ratings</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {allStores.map((store) => (
                  <TableRow key={store.id}>
                    <TableCell>{store.name}</TableCell>
                    <TableCell>{store.email}</TableCell>
                    <TableCell>{store.address}</TableCell>
                    <TableCell>
                      <Rating
                        value={averageRatings[store.id]?.average || 0}
                        readOnly
                        precision={0.5}
                      />
                      <span>({averageRatings[store.id]?.total || 0})</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
    </>
  );
};

export default Stores;

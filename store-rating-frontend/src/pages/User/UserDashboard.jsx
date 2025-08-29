import { useEffect, useState } from "react";
import { Box, Container, Typography, TextField, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Rating, Button, } from "@mui/material";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import LogoutButton from "../../component/Logout";
import UpdatePasswordModal from "../../component/UpdatePassword/UpdatePasswordModal";

const UserDashboard = () => {
  const { user, token } = useAuth();
  const [stores, setStores] = useState([]);
  const [userRatings, setUserRatings] = useState({});
  const [modifiedRatings, setModifiedRatings] = useState({});
  const [averageRatings, setAverageRatings] = useState({});
  const [filter, setFilter] = useState("");

  {/* Fetch Stores */ }
  const fetchStores = async () => {
    const res = await api.get("/user/stores", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setStores(res.data);
  };

  {/* Fetch Ratings by User */ }
  const fetchUserRatings = async () => {
    const res = await api.get(`/rating/user/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const ratingMap = {};
    res.data.forEach((r) => {
      ratingMap[r.store_id] = r.rating;
    });
    setUserRatings(ratingMap);
  };


  const handleModifyChange = (storeId, newValue) => {
    setModifiedRatings((prev) => ({ ...prev, [storeId]: newValue }));
  };

  {/* Add Ratings */ }
  const handleSubmitRating = async (storeId) => {
    console.log("storeid in handlesubmitrating", storeId)
    const newRating = modifiedRatings[storeId];
    if (!newRating) return;

    await api.post(`/rating/${storeId}`,
      { rating: newRating },
      { headers: { Authorization: `Bearer ${token}` }, }
    );
    setUserRatings((prev) => ({ ...prev, [storeId]: newRating }));
    setModifiedRatings((prev) => ({ ...prev, [storeId]: undefined }));
    fetchStores();
    fetchAverageRatings();
  };

  {/* Filter Stores */ }
  const filteredStores = stores.filter((store) =>
    [store.name, store.address].some((field) =>
      field.toLowerCase().includes(filter.toLowerCase())
    )
  );

  {/* Fetch Average Ratings */ }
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
    fetchStores();
    fetchUserRatings();
    fetchAverageRatings();
  }, []);

  // console.log("user rating", userRatings)
  // console.log("stores", stores)
  // console.log("User", user)

  return (
    <Container sx={{ mt: 6 }}>
      <LogoutButton />
      <UpdatePasswordModal />
      <Typography variant="h4" gutterBottom> Store Listings </Typography>

      <TextField
        label="Search stores"
        fullWidth
        margin="normal"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Address</b></TableCell>
              <TableCell><b>Overall Rating (Total Ratings)</b></TableCell>
              <TableCell><b>Your Rating</b></TableCell>
              <TableCell><b>Modify Rating</b></TableCell>
              <TableCell><b>Submit</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredStores.map((store) => (
              <TableRow key={store.store_id}>

                {/* Name */}
                <TableCell>{store.name}</TableCell>

                {/* Address */}
                <TableCell>{store.address}</TableCell>

                {/* Overall Rating */}
                <TableCell>
                  <Rating
                    value={averageRatings[store.store_id]?.average || 0}
                    readOnly
                    precision={0.5}
                  />
                  <span>({averageRatings[store.store_id]?.total || 0})</span> </TableCell>

                {/* Your Rating */}
                <TableCell> <Rating value={userRatings[store.store_id] || 0} precision={1} readOnly /> </TableCell>

                {/* Modify Rating */}
                <TableCell>
                  <Rating
                    value={
                      modifiedRatings[store.store_id] !== undefined
                        ? modifiedRatings[store.store_id] : userRatings[store.store_id] || 0
                    }
                    onChange={(e, newValue) => handleModifyChange(store.store_id, newValue)}
                  />
                </TableCell>

                {/* Submit */}
                <TableCell>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => handleSubmitRating(store.store_id)}
                    disabled={modifiedRatings[store.store_id] === undefined}
                  >
                    Submit
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default UserDashboard;

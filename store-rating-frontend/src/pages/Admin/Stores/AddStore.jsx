import React, { useEffect, useState } from "react";
import { Box, Container, Paper, TextField, Button, Typography, MenuItem, Select, InputLabel, FormControl, } from "@mui/material";
import api from "../../../api/axios";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

const AddStore = ({ fetchAllStores }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [owners, setOwners] = useState([]);
  const [ownerId, setOwnerId] = useState("");

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const res = await api.get("/admin/users?role=store_owner");
        setOwners(res.data || []);
      } catch (err) {
        console.error("Failed to fetch store owners", err);
      }
    };
    fetchOwners();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/add-store", {
        name,
        email,
        address,
        owner_id: ownerId,
      });
      alert("Store added successfully");
      setName("");
      setAddress("");
      setOwnerId("");
      setEmail("");
      fetchAllStores();
      handleClose();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to add store");
    }
  };

  return (
    <>
      <Container maxWidth="sm" sx={{ m: 2 }}>
        <React.Fragment>
          <Button variant="outlined" onClick={handleClickOpen}>
            Add Store
          </Button>
          <Dialog open={open} onClose={handleClose}>
            <DialogTitle>Add New Store</DialogTitle>
            <DialogContent dividers>
              <Box
                id="add-store"
                component="form"
                onSubmit={handleSubmit}
                sx={{ maxWidth: 400, mx: "auto" }}
              >
                <TextField
                  label="Store Name"
                  fullWidth
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  margin="normal"
                />
                <TextField
                  label="Store Email"
                  fullWidth
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  margin="normal"
                />
                <TextField
                  label="Address"
                  fullWidth
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  margin="normal"
                />
                <FormControl fullWidth margin="normal" required>
                  <InputLabel>Select Store Owner</InputLabel>
                  <Select
                    value={ownerId}
                    label="Select Store Owner"
                    onChange={(e) => setOwnerId(e.target.value)}
                  >
                    {owners.map((owner) => (
                      <MenuItem key={owner.id} value={owner.id}>
                        {owner.name} ({owner.email})
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </DialogContent>
            <DialogActions>
              <Button sx={{ mt: 2 }} onClick={handleClose} variant="contained"> Cancel</Button>
              <Button
                type="submit"
                form="add-store"
                variant="contained"
                color="primary"
                sx={{ mt: 2 }}
                disabled={loading}
              >
                {loading ? "Adding..." : "Add Store"}
              </Button>
            </DialogActions>
          </Dialog>
        </React.Fragment>
      </Container>
    </>
  );
};

export default AddStore;

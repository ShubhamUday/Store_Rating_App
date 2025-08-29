import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PrivateRoute from "./auth/PrivateRoute";
import Layout from "./component/Layout/Layout";

import AdminDashboard from "./pages/Admin/Dashboard/AdminDashboard";
import Stores from "./pages/Admin/Stores/Stores";
import Users from "./pages/Admin/Users/Users";
import UserDashboard from "./pages/User/UserDashboard";
import StoreOwnerDashboard from "./pages/StoreOwner/StoreOwnerDashboard";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>

          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* <Route path="/user/*" element={
            <Layout>
              <Routes>
                <Route path="dashboard" element={<PrivateRoute role="user"> <UserDashboard /> </PrivateRoute>} />

              </Routes>
            </Layout>
          }/> */}

          {/* Admin */}
          <Route path="/admin" element={<Layout />}>

            <Route path="dashboard" element={<PrivateRoute role="admin"> <AdminDashboard /> </PrivateRoute>} />

            <Route path="stores" element={<PrivateRoute role="admin"> <Stores /> </PrivateRoute>} />
            <Route path="users" element={<PrivateRoute role="admin"> <Users /> </PrivateRoute>} />
          </Route>

          {/* Normal User */}
          <Route path="/user/dashboard" element={<PrivateRoute role="user"> <UserDashboard /> </PrivateRoute>} />

          {/* Store Owner */}
          <Route path="/store-owner/dashboard" element={<PrivateRoute role="store_owner"> <StoreOwnerDashboard /> </PrivateRoute>} />

        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

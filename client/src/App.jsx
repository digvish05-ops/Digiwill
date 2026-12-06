import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Vault from "./pages/Vault";
import Nominees from "./pages/Nominees";
import CheckIn from "./pages/CheckIn";
import Activity from "./pages/Activity";
import NotFound from "./pages/NotFound";

import ProtectedRoute from "./components/ProtectedRoute";

function PrivatePage({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}

export default function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={
          <PrivatePage><Dashboard /></PrivatePage>
        } />

        <Route path="/vault" element={
          <PrivatePage><Vault /></PrivatePage>
        } />

        <Route path="/nominees" element={
          <PrivatePage><Nominees /></PrivatePage>
        } />

        <Route path="/check-in" element={
          <PrivatePage><CheckIn /></PrivatePage>
        } />

        <Route path="/activity" element={
          <PrivatePage><Activity /></PrivatePage>
        } />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
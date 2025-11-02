import { BrowserRouter, Routes, Route } from "react-router-dom";
import {Home} from "../pages/Home";
import {StreamView} from "../pages/StreamView";
import {Profile} from "../pages/Profile";
import {Login} from "../pages/Login";
import  Navbar  from "../components/Navbar";


export default function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stream/:key" element={<StreamView />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

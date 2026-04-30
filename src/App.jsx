import {Routes, Route, Link, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
 } from "recharts";


 import "./App.css";

   export default function App() {

   const [loggedIn, setLoggedIn] = useState (() => {
    return localStorage.getItem("auth") === "true";
  });

  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");

  const [search, setSearch] = useState("");
  const [loginToast, setLoginToast] = useState(false);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { 
  setTimeout(() => { 
  setUsers([ 
    { id: 1, name: "Disha Martorkar", email: "disha@mail.com", company: "Google" },
    { id: 2, name: "Emma Nielsen", email: "Emma@mail.com", company: "Meta" },
    { id: 3, name: "Kira Mena", email: "Kira@mail.com", company: "Amazon" },
    { id: 4, name: "Stacy Smith", email: "Smith@mail.com", company: "Apple" },
  ]);

  setLoading(false);

  }, 500);
  }, []);

  // Login side alt input fungerer//
  const handleLogin = () => {
      if (!email || !password) return;

      setLoggedIn(true);
      localStorage.setItem("auth", "true");

      setLoginToast(true);
      setTimeout(() => setLoginToast(false), 2000);
  };

    const handleLogout = () => {
      setLoggedIn(false);
      localStorage.removeItem("auth");

    };

    const filteredUsers = users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );

    const chartData = [
      {name: "Mon", users: 10 },
      {name: "Tue", users: 18 },
      {name: "Wed", users: 22 },
      {name: "Thu", users: 30 },
      {name: "Fre", users: 26 },
    ];

    return (

      <div className="layout">
            {/* Sidebar */}
      <div className="sidebar">
      <h2> The DashBoard </h2>

    <Link to="/">Home</Link>
    <Link to="/users">Users</Link>
    <Link to="/login">Login</Link>

    {loggedIn && (
      <button onClick={handleLogout} className="logout">
        Logout
      </button>
    )}

  </div>

  {/* Main */}

  <div className="main">

    {loginToast && (
      <div className="toast">
       Welcome Back Hunny :)
  </div>

  )}


  <Routes>

  <Route
    path="/"
    element= {
     <>
    <h1 className="title">DashBoard Overview</h1>
 
   <div className="cards">
   <div className="card"> {users.length} Active Users</div>
   <div className="card"> System Activity</div>
   <div className="card"> Stable Performance</div>
   </div>

     <div className="chart-box">
      <h3> Activity Overview</h3>
    
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={chartData}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line
        type="monotone"
        dataKey="users"
        stroke="#b5838d"
        strokeWidth={3}
        />
      </LineChart>
    </ResponsiveContainer>

    <div style={{ marginTop: "10px", fontSize: "13px", color: "#666"}}>
    This chart represents system activity (login + interactions), not total users.
    </div>
    </div>
    </>
 }
 />


 {/*Brukere*/}
 <Route
 path="/users"
 element={
  loggedIn ? (
    <>
    <h1 className="title">Users</h1>

    <input
    className="search"
    placeholder="Search users..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    />

  {loading ? (
    <p>Loading users ... </p>
  ) : filteredUsers.length === 0 ? (
    <p>No user Found</p>

  ) : (
    <div className="user-grid">
     {filteredUsers.map((u) => (
    <div key={u.id} className="user-card">
      <h3>{u.name}</h3>
      <p>{u.email}</p>
      <span>{u.company}</span>
      </div>
))}
</div>
  )}      
</>
) : (

  <div className="login-box">
    <h2> Login Required</h2>

    <p style={{ fontSize: "13px", color: "#666" }}>
      This is a demo DashBoard. Please Log in to access user data.  
    </p>

    <Link to="/Login"> Go to Login</Link>
    </div>
)
}
 />

  {/*Login*/}
  <Route
  path="/login"
  element={
    <div className="login-box">
      <h2>Login</h2>

      <div style={{
        fontSize: "13px",
        marginBottom: "10px",
        color: "#666",
        background: "#fff0f6",
        padding: "8px",
        borderRadius: "8px",

      }}>

      Demo mode: you can type ANY email and password to log in
      </div>

    {loggedIn ? (
    <p>Login successful</p>
    ) : (
      <>
    <input 
    placeholder= "Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    />
  
  <input
   type="password"
   placeholder="Password"
   value={password}
   onChange={(e) => setpassword(e.target.value)}
   />

    <button onClick={handleLogin}>
      Enter DashBoard
      </button>
      </>
    )}
    </div>
  }
/>

</Routes>
</div>
</div>
    );
  }


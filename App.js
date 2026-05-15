import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [pets, setPets] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    breed: "",
    age: "",
    imageUrl: ""
  });

  const fetchPets = () => {
    axios.get("http://localhost:8080/pets")
      .then((res) => setPets(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchPets();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:8080/pets", form)
      .then(() => {

        fetchPets();

        setForm({
          name: "",
          breed: "",
          age: "",
          imageUrl: ""
        });

      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="app">

      {/* SIDEBAR */}
      <div className="sidebar">

        <div className="logo-box">

          <div className="logo-icon">
            🐾
          </div>

          <div>
            <h2>PawsMyuru</h2>
            <p>Mysuru Pet Community</p>
          </div>

        </div>

        <div className="menu">

          <h4>DISCOVER</h4>

          <button className="menu-btn active">
            Dashboard
          </button>

          <button className="menu-btn">
            Adopt a Pet
          </button>

          <button className="menu-btn">
            Lost & Found
          </button>

          <button className="menu-btn">
            Map View
          </button>

        </div>

      </div>

      {/* MAIN */}
      <div className="main">

        {/* TOPBAR */}
        <div className="topbar">

          <h1>Dashboard</h1>

          <div className="search-box">

            <input
              type="text"
              placeholder="Search pets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <button className="post-btn">
            + Post
          </button>

        </div>

        {/* STATS */}
        <div className="stats-grid">

          <div className="stat-card">
            <h3>Pets for Adoption</h3>
            <h1>{pets.length}</h1>
            <p>+5 this week</p>
          </div>

          <div className="stat-card">
            <h3>Lost Reports</h3>
            <h1>12</h1>
            <p>4 urgent</p>
          </div>

          <div className="stat-card">
            <h3>Found Pets</h3>
            <h1>9</h1>
            <p>3 reunited</p>
          </div>

          <div className="stat-card">
            <h3>Active Users</h3>
            <h1>241</h1>
            <p>Mysuru</p>
          </div>

        </div>

        {/* FORM */}
        <div className="form-card">

          <h2>Add New Pet</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Pet Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              type="text"
              name="breed"
              placeholder="Breed"
              value={form.breed}
              onChange={handleChange}
            />

            <input
              type="number"
              name="age"
              placeholder="Age"
              value={form.age}
              onChange={handleChange}
            />

            <input
              type="text"
              name="imageUrl"
              placeholder="Image URL"
              value={form.imageUrl}
              onChange={handleChange}
            />

            <button type="submit">
              Add Pet
            </button>

          </form>

        </div>

        {/* PET LIST */}
        <h2 className="section-title">
          Recent Listings
        </h2>

        <div className="pet-grid">

          {pets
            .filter((pet) =>
              (pet.name || "")
                .toLowerCase()
                .includes(search.toLowerCase()) ||

              (pet.breed || "")
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((pet) => (

              <div
                className="pet-card"
                key={pet.id}
              >

                <img
                  src={pet.imageUrl || "https://placedog.net/500"}
                  alt={pet.name}
                />

                <div className="pet-info">

                  <h3>{pet.name}</h3>

                  <p>
                    {pet.breed} • {pet.age} yrs
                  </p>

                  <span className="tag">
                    Adoption
                  </span>

                </div>

              </div>

            ))}

        </div>

      </div>

    </div>
  );
}

export default App;
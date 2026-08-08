import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setForm(res.data.user);

    } catch (err) {
      console.log(err);
      alert("Failed to load profile");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      await API.put("/auth/profile", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Profile Updated Successfully");

    } catch (err) {
      console.log(err);
      alert("Update Failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <div className="max-w-xl mx-auto pt-32 px-8">

        <div className="bg-white shadow-xl rounded-xl p-8">

          <h1 className="text-4xl font-bold text-green-800 mb-8">
            My Profile
          </h1>

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg mb-4"
            placeholder="Name"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg mb-4"
            placeholder="Email"
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg mb-6"
            placeholder="Phone"
          />

          <button
            onClick={updateProfile}
            className="w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800"
          >
            Update Profile
          </button>

          <button
            onClick={logout}
            className="w-full bg-red-600 text-white py-3 rounded-lg mt-4 hover:bg-red-700"
          >
            Logout
          </button>

        </div>

      </div>
    </>
  );
}

export default Profile;
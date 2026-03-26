import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/contacts";

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const fetchContacts = async () => {
    try {
      const res = await axios.get(API);
      setContacts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const addContact = async () => {
    if (!form.name || !form.email || !form.phone) {
      alert("Fill all fields");
      return;
    }

    try {
      await axios.post(API, form);
      setForm({ name: "", email: "", phone: "" });
      fetchContacts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h1>📇 Contact Manager</h1>

      <div className="form">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <button onClick={addContact}>Add Contact</button>
      </div>

      <div className="list">
        {contacts.length === 0 ? (
          <p>No contacts yet</p>
        ) : (
          contacts.map((c) => (
            <div className="card" key={c._id}>
              <h3>{c.name}</h3>
              <p>{c.email}</p>
              <p>{c.phone}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
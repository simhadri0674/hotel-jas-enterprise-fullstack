
"use client";
import axios from "axios";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ name: "", date: "", guests: 1 });

  const submitReservation = async () => {
    await axios.post("http://localhost:5000/api/reservations", form);
    alert("Reservation submitted!");
  };

  return (
    <main style={{ padding: 40 }}>
      <h1>Hotel Jas Vizag - Premium Dining</h1>
      <h2>Reserve Table</h2>
      <input placeholder="Name" onChange={(e)=>setForm({...form,name:e.target.value})}/><br/>
      <input type="date" onChange={(e)=>setForm({...form,date:e.target.value})}/><br/>
      <input type="number" min="1" onChange={(e)=>setForm({...form,guests:e.target.value})}/><br/>
      <button onClick={submitReservation}>Reserve</button>
    </main>
  );
}

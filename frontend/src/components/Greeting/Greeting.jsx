import React, { useState } from "react";
import Paragraph from "../Text/Paragraph";

export default function Greeting() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [userData, setUserData] = useState({
    name: "",
    age: 0,
    email: "",
    password: "",
  });

  const handleSubmit = () => {
    localStorage.setItem("name", name);
    localStorage.setItem("age", age);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    alert("submitted successfully");
    setName("");
    setAge(0);
    setEmail("");
    setPassword("");
  };
  return (
    <>
      <h1>Hi, {name} </h1>
      {/* <Paragraph info={obj} />
      <Paragraph info={obj} /> */}
      <input
        type="text"
        placeholder="enter your name"
        value={name}
        // onChange={(e) => {
        //   setName(e.target.value);
        // }}
        onChange={(e) => setUserData()}
      />

      <input
        type="number"
        placeholder="enter your naageme"
        value={age}
        onChange={(e) => {
          setAge(e.target.value);
        }}
      />
      <input
        type="email"
        placeholder="enter your email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
        }}
      />
      <input
        type="password"
        placeholder="enter your password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
        }}
      />
      <button type="submit" onClick={() => handleSubmit()}>
        Submit
      </button>
      {/* jsx */}
    </>
  );
}

// component based arch => cba
// reusable component
// best pratice =>

// hooks => useState
// useNaviagte
import { useState } from "react";
// useHook.js
// useContext
// useMemo
export default function ReadData() {
  const [name, setName] = useState(localStorage.getItem("name"));
  const [age, setAge] = useState(localStorage.getItem("age"));
  const [email, setEmail] = useState(localStorage.getItem("email"));
  const [password, setPassword] = useState(localStorage.getItem("password"));
  const handleClick = () => {
    setAge(localStorage.getItem("age"));
    setName(localStorage.getItem("name"));
    setPassword(localStorage.getItem("password"));
    setEmail(localStorage.getItem("email"));
  };
  return (
    <>
      <button onClick={() => handleClick()}>click to show data</button>
      <h1>{name}</h1>
      <h1>{email}</h1>
      <h1>{password}</h1>
      <h1>{age}</h1>
    </>
  );
}

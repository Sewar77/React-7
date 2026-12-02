export default function Myinformation({ name, age, major, car }) {
  // debug
  console.log("==", name, age, major, car);

  return (
    <>
      <h2>hi from information</h2>
      <p>{name}</p>
      <p>{age}</p>
      <p>{major}</p>
      <p>{car}</p>
    </>
  );
}

import Paragraph from "../Text/Paragraph";

export default function Greeting({ name }) {
  const obj = {
    name: "sewar",
    uni: "yarmouk",
    age: 22,
    info: true,
  };
  return (
    <>
      <h1>Hi, {name} </h1>
      <Paragraph info={obj} />
      {/* jsx */}
    </>
  );
}

export default function Paragraph({ info }) {
  console.log("info", info);

  return (
    <>
      <p className=" text-xl">my name {info?.name}</p>
      <p className=" text-xl">my university {info?.age}</p>
      <p className=" text-xl">my age: {info?.uni}</p>
      <p className=" text-xl">my info {info?.info}</p>
    </>
  );
}

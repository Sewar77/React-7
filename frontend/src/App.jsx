import ClickMe from "./components/Buttons/ClickMe";
import Disabled from "./components/Buttons/Disables";
import Greeting from "./components/Greeting/Greeting";
import "./App.css";
import Header from "./components/Header/Header";
import Paragraph from "./components/Text/Paragraph";
import Grid from "./components/Grid/Grid";
import Myinformation from "./components/Text/Information";
import ReadData from "./components/Data/ReadData";
function App() {
  // js
  const info = [
    {
      name: "",
      age: "",
      car: "",
      major: "",
    },
  ];

  const s = "raneem";
  return (
    <>
      <Greeting />
      <ReadData />
      {/* <Header />
      <Greeting name={s} />
      {/* props */}
      {/* self closed */}
      {/* <div
        className="flex flex-row gap-3 flex-nowrap justify-center
"
      >
        <ClickMe />
        <Disabled />
      </div>
      <Paragraph />
      <div className="my-[20px] p-3">
        <Myinformation name="sewar" age={322} major={"ssss"} car={true} />
      </div>
      <div>
        <Grid />
      </div> */}
    </>
  );
}

export default App;

// components based archetecture => cba

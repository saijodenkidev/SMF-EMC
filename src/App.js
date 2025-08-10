import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import IndoorDetailPage from "./routes/indoor_detail";
import FerriteDetailPage from "./routes/ferrite_detail";
// import AirTestPage from "./routes/air_test";
// import AirSuggestionPage from "./routes/air_suggestion";
import { AirDeatilContext } from "./components/air_detail_context";
import NotFound from "./routes/not_found";
import './App.css';

function App() {
  const [airDeatil, setAirDetail] = useState()
  return (
    <AirDeatilContext.Provider value={{airDeatil, setAirDetail}}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<IndoorDetailPage page={"indoor_detail"}/>}/>

        <Route path="/ferrite_detail" element={<FerriteDetailPage page={"ferrite_detail"}/>}/>

        {/* <Route path="/air_detail" element={<AirDetailPage page={"air_detail"}/>}/>

        <Route path="/air_test" element={<AirTestPage page={"air_test"}/>}/>

        <Route path="/air_suggestion" element={<AirSuggestionPage page={"air_suggestion"}/>}/> */}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    </AirDeatilContext.Provider>
  );
}

export default App;

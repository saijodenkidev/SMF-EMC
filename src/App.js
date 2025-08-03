import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AirDetailPage from "./routes/air_detail";
import AirTestPage from "./routes/air_test";
import AirSuggestionPage from "./routes/air_suggestion";
import { AirDeatilContext } from "./components/air_detail_context";

import './App.css';

function App() {
  const [airDeatil, setAirDetail] = useState()
  return (
    <AirDeatilContext.Provider value={{airDeatil, setAirDetail}}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AirDetailPage page={"air_detail"}/>}/>

        <Route path="/air_detail" element={<AirDetailPage page={"air_detail"}/>}/>

        <Route path="/air_test" element={<AirTestPage page={"air_test"}/>}/>

        <Route path="/air_suggestion" element={<AirSuggestionPage page={"air_suggestion"}/>}/>

        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </BrowserRouter>
    </AirDeatilContext.Provider>
  );
}

export default App;

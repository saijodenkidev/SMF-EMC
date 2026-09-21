import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import IndoorDetailPage from "./routes/indoor_detail";
import OutdoorDetailPage from "./routes/outdoor_detail";
import FerriteDetailPage from "./routes/ferrite_detail";
import MeasuringPage from "./routes/measuring";
import IndoorSuggestionPage from "./routes/indoor_sugguest";
import OutdoorSuggestionPage from "./routes/outdoor_sugguest";
import FerriteSuggestionPage from "./routes/ferrite_suggest";

import { AirDeatilContext } from "./components/airDetailContext";
import { AirResultContext } from "./components/airResultContext";
import NotFound from "./routes/not_found";
import './App.css';

function App() {
  const [airDetail, setAirDetail] = useState()
  const [airResult, setAirResult] = useState()
  return (
    <AirDeatilContext.Provider value={{airDetail, setAirDetail}}>
    <AirResultContext.Provider value={{airResult, setAirResult}}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<IndoorDetailPage page={"air_detail"}/>}/>

        <Route path="/indoor_detail" element={<IndoorDetailPage page={"air_detail"}/>}/>
        <Route path="/outdoor_detail" element={<OutdoorDetailPage page={"air_detail"}/>}/>
        <Route path="/ferrite_detail" element={<FerriteDetailPage page={"air_detail"}/>}/>

        <Route path="/measuring" element={<MeasuringPage page={"measuring"}/>}/>

        <Route path="/indoor_suggestion" element={<IndoorSuggestionPage page={"suggestion"}/>}/>
        <Route path="/outdoor_suggestion" element={<OutdoorSuggestionPage page={"suggestion"}/>}/>
        <Route path="/ferrite_suggestion" element={<FerriteSuggestionPage page={"suggestion"}/>}/>


        {/* <Route path="/air_detail" element={<AirDetailPage page={"air_detail"}/>}/>

        <Route path="/air_test" element={<AirTestPage page={"air_test"}/>}/>

        <Route path="/air_suggestion" element={<AirSuggestionPage page={"air_suggestion"}/>}/> */}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    </AirResultContext.Provider>
    </AirDeatilContext.Provider>
  );
}

export default App;

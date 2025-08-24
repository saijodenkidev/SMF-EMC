import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import settingIcon from "../assets/image/nav/setting.png";
import toolIcon from "../assets/image/nav/tool.png";
import reportIcon from "../assets/image/nav/report.png";

const Nav = (props) => {
  let navigate = useNavigate();
  const location = useLocation();
  console.log('location.pathname ==> ', location.pathname)
  const [airDetail, setAirDetail] = useState(props.page === "air_detail");
  const [measuring] = useState(props.page === "measuring");
  const [suggestion] = useState(props.page === "suggestion");

  const [indoorDetail] = useState(location.pathname === "/indoor_detail");
  const [outdoorDetail] = useState(location.pathname === "/outdoor_detail");
  const [ferriteDetail] = useState(location.pathname === "/ferrite_detail");

  const [airDetailOpen, setAirDetailOpen] = useState(airDetail);
  const [suggestionOpen, setSuggestionOpen] = useState(suggestion);
  const [indoorSuggest] = useState(location.pathname === "/indoor_suggestion");
  const [outdoorSuggest] = useState(location.pathname === "/outdoor_suggestion");
  const [ferriteSuggest] = useState(location.pathname === "/ferrite_suggestion");


  return (
    <div className="nav-container">
      <div className="nav-btn-container">
        <div
          className={airDetail ? "nav-btn nav-active" : "nav-btn"}
          onClick={() => {
            // setAirDetail(props.page === "air_detail" ? true : !airDetail);
            setAirDetailOpen(!airDetailOpen);
          }}
        >
          <img
            src={toolIcon}
            className="nav-icon"
            style={{ filter: airDetail ? "grayscale(0)" : "grayscale(1)" }}
          />
          <p className="nav-text">รายละเอียดเครื่องปรับอากาศ</p>
          <div className="nav-bottom-border"></div>
        </div>
        <div
          className="nav-sub-container"
          style={{
            maxHeight: airDetailOpen ? 250 : 0,
          }}
        >
          <div
            onClick={() => {
              navigate("/indoor_detail");
              setAirDetailOpen(true);
            }}
            className={indoorDetail ? "nav-sub-active": ""}
          >
            Indoor EMI Filter 
          </div>
          <div
            onClick={() => {
              navigate("/outdoor_detail");
              setAirDetailOpen(true);
            }}
            className={outdoorDetail ? "nav-sub-active": ""}
          >
            Outdoor EMI Filter 
          </div>
          <div
            onClick={() => {
              navigate("/ferrite_detail");
              setAirDetailOpen(true);
            }}
            className={ferriteDetail ? "nav-sub-active": ""}
          >
            Ferrite core position
          </div>
        </div>

        <div
          className={measuring ? "nav-btn nav-active" : "nav-btn"}
        >
          <img
            src={settingIcon}
            className="nav-icon"
            style={{ filter: measuring ? "grayscale(0)" : "grayscale(1)" }}
          />
          <p className="nav-text">มาตาฐานการทดสอบ และผลการทดสอบ</p>
          <div className="nav-bottom-border"></div>
        </div>

        <div
          className={suggestion ? "nav-btn nav-active" : "nav-btn"}
        >
          <img
            src={reportIcon}
            className="nav-icon"
            style={{ filter: suggestion ? "grayscale(0)" : "grayscale(1)" }}
          />
          <p className="nav-text">ข้อแนะนำ</p>
          <div className="nav-bottom-border"></div>
        </div>

        <div
          className="nav-sub-container"
          style={{
            maxHeight: suggestionOpen ? 250 : 0,
          }}
        >
          <div
            className={indoorSuggest ? "nav-sub-active": ""}
          >
            Indoor EMI Filter 
          </div>
          <div
            className={outdoorSuggest ? "nav-sub-active": ""}
          >
            Outdoor EMI Filter 
          </div>
          <div
            className={ferriteSuggest ? "nav-sub-active": ""}
          >
            Ferrite core position
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nav;

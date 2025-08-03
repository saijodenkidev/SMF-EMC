import { useState } from "react";
import { useNavigate } from "react-router-dom";
import settingIcon from "../assets/image/nav/setting.png";
import toolIcon from "../assets/image/nav/tool.png";
import reportIcon from "../assets/image/nav/report.png";

const Nav = (props) => {
  let navigate = useNavigate();

  const [airDetail] = useState(props.page === "air_detail");
  const [airTest] = useState(props.page === "air_test");
  const [airSuggestion] = useState(props.page === "air_suggestion");

  return (
    <div className="nav-container">
      <div className="nav-btn-container">
        <div
          className={airDetail ? "nav-btn nav-active" : "nav-btn"}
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
          className={airTest ? "nav-btn nav-active" : "nav-btn"}
        >
          <img
            src={settingIcon}
            className="nav-icon"
            style={{ filter: airTest ? "grayscale(0)" : "grayscale(1)" }}
          />
          <p className="nav-text">รายละเอียดผลทดสอบเครื่องปรับอากาศ</p>
          <div className="nav-bottom-border"></div>
        </div>

        <div
          className={airSuggestion ? "nav-btn nav-active" : "nav-btn"}
          onClick={() => navigate("/air_suggestion")}
        >
          <img
            src={reportIcon}
            className="nav-icon"
            style={{ filter: airSuggestion ? "grayscale(0)" : "grayscale(1)" }}
          />
          <p className="nav-text">ข้อแนะนำในการปรับเครื่องปรับอากาศ</p>
          <div className="nav-bottom-border"></div>
        </div>
      </div>
    </div>
  );
};

export default Nav;

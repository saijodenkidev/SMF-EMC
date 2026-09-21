import { useState } from "react";
import { Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import logo from "../assets/image/header/logo.png";
import menu from "../assets/image/menu.png";


const Header = () => {
  const navigate = useNavigate();

  const [openMenu, setOpenMenu] = useState(false);
  const [airDetailOpen, setAirDetailOpen] = useState(false);
  const [standardOpen, setStandardOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <>
      <div className="header d-none d-xl-block">
        <Row className="header-row mx-0">
          <Col xs={9}>
            <h3 className="header-title px-4">
              { "Smart Lab IoT Tester and AI Software for EMC" }
            </h3>
          </Col>
          <Col>
            <div className="d-flex justify-content-end px-4">
              <img
                src={logo}
              />
            </div>
          </Col>
        </Row>
      </div>
      <div className="header-xs py-2 d-xl-none">
        <img
          src={logo}
          alt={"saijo-denki"}
          className="my-1"
          onClick={() => navigate("/")}
        />
        <img
          src={menu}
          alt={"menu"}
          className="menu-btn"
          onClick={() => {
            setOpenMenu(!openMenu);
          }}
        />
      </div>
      <div
        className="menu-container d-xl-none"
        style={{
          visibility: openMenu ? "visible" : "hidden",
          opacity: openMenu ? 1 : 0,
        }}
      >
        {/* <div className="menu-list py-2" onClick={() => navigate("/")}>
          INDOOR UNIT
        </div>
        <div className="menu-list py-2" onClick={() => navigate("/outdoor_unit")}>
          OUTDOOR UNIT
        </div> */}
        <div
          className="menu-list py-2"
          onClick={() => {
            setAirDetailOpen(!airDetailOpen);
          }}
        >
          รายละเอียดเครื่องปรับอากาศ
          <div
            className="chevron"
            style={{
              transform: airDetailOpen ? "rotate(90deg)" : "rotate(0deg)",
            }}
          ></div>
        </div>
        <div
          className="nav-list-container"
          style={{
            visibility: airDetailOpen ? "visible" : "hidden",
            maxHeight: airDetailOpen ? "100%" : 0,
          }}
        >
          <div
            onClick={() => {
              navigate("/indoor_detail");
              setAirDetailOpen(false);
              setOpenMenu(false);
            }}
          >
            Indoor EMI Filter 
          </div>
          <div
            onClick={() => {
              navigate("/outdoor_detail");
              setAirDetailOpen(false);
              setOpenMenu(false);
            }}
          >
            Outdoor EMI Filter
          </div>
          <div
            onClick={() => {
              navigate("/ferrite_detail");
              setAirDetailOpen(false);
              setOpenMenu(false);
            }}
          >
            Ferrite core position
          </div>
        </div>
       
      </div>
    </>
  );
};

export default Header;

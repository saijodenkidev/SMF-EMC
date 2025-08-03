import { useState } from "react";
import { Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import logo from "../assets/image/header/logo.png";
import menu from "../assets/image/menu.png";


const Header = () => {
  const navigate = useNavigate();

  const [openMenu, setOpenMenu] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [standardOpen, setStandardOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <>
      <div className="header d-none d-xl-block">
        <Row className="header-row mx-0">
          <Col xs={9}>
            <h3 className="header-title px-4">
              { "Smart Lab IoT Tester and AI Software for Calorie Meter Room" }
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
        <div className="menu-list py-2" onClick={() => navigate("/")}>
          INDOOR UNIT
        </div>
        <div className="menu-list py-2" onClick={() => navigate("/outdoor_unit")}>
          OUTDOOR UNIT
        </div>
        <div
          className="menu-list py-2"
          onClick={() => {
            setHistoryOpen(!historyOpen);
            setReportOpen(false);
            setStandardOpen(false);
          }}
        >
          ข้อมูลประวัติการทดสอบ
          <div
            className="chevron"
            style={{
              transform: historyOpen ? "rotate(90deg)" : "rotate(0deg)",
            }}
          ></div>
        </div>
        <div
          className="nav-list-container"
          style={{
            visibility: historyOpen ? "visible" : "hidden",
            maxHeight: historyOpen ? "100%" : 0,
          }}
        >
          <div
            onClick={() => {
              navigate("/history_indoor_unit");
              setHistoryOpen(false);
            }}
          >
            INDOOR UNIT
          </div>
          <div
            onClick={() => {
              navigate("/history_outdoor_unit");
              setHistoryOpen(false);
            }}
          >
            OUTDOOR UNIT
          </div>
        </div>
        <div
          className="menu-list py-2"
          onClick={() => {
            setHistoryOpen(false);
            setReportOpen(!reportOpen);
            setStandardOpen(false);
          }}
        >
          รายงานการผลิตเครื่องปรับอากาศ
          <div
            className="chevron"
            style={{
              transform: reportOpen ? "rotate(90deg)" : "rotate(0deg)",
            }}
          ></div>
        </div>
        <div
          className="nav-list-container"
          style={{
            visibility: reportOpen ? "visible" : "hidden",
            maxHeight: reportOpen ? "100%" : 0,
          }}
        >
          <div
            onClick={() => {
              navigate("/report_indoor_unit");
              setReportOpen(false);
            }}
          >
            INDOOR UNIT 
          </div>
          <div
            onClick={() => {
              navigate("/report_outdoor_unit");
              setReportOpen(false);
            }}
          >
            OUTDOOR UNIT
          </div>
        </div>

                <div
          className="menu-list py-2"
          onClick={() => {
            setHistoryOpen(false);
            setReportOpen(false);
            setStandardOpen(!standardOpen);
          }}
        >
          เพิ่มข้อมูลเครื่องปรับอากาศ
          <div
            className="chevron"
            style={{
              transform: standardOpen ? "rotate(90deg)" : "rotate(0deg)",
            }}
          ></div>
        </div>
        <div
          className="nav-list-container"
          style={{
            visibility: standardOpen ? "visible" : "hidden",
            maxHeight: standardOpen ? "100%" : 0,
          }}
        >
          <div
            onClick={() => {
              navigate("/std_indoor_unit");
              setStandardOpen(false);
            }}
          >
            INDOOR UNIT 
          </div>
          <div
            onClick={() => {
              navigate("/std_outdoor_unit");
              setStandardOpen(false);
            }}
          >
            OUTDOOR UNIT
          </div>
        </div>
       
      </div>
    </>
  );
};

export default Header;

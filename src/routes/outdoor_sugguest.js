import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Col, Button } from "react-bootstrap";
import Header from "../components/Header";
import Nav from "../components/Nav";
import { AirDeatilContext } from "../components/airDetailContext";
import EMIcircuit from "../assets/image/EMI.png"
import SuggestionCard from "../components/SuggestionCard";

const OutdoorSuggestionPage = (props) => {
  let navigate = useNavigate();

  const { airDetail } = useContext(AirDeatilContext)
  const [ outdoor ] = useState(airDetail?.outdoor || {});
  console.log('outdoor ==> ', airDetail)
  const resSuggest = {
    outdoor_l1: '78.5',
    outdoor_cx1: '10',
    outdoor_cx2: '50',
    outdoor_cy1: '10.5',
    outdoor_cy2: '88.88',
  }

  return (
    <div className="main-bg">
      <Header />
      <Nav page={props.page} />
      <div className="body-container mt-4 pt-5">
        <SuggestionCard typeAir="outdoor" value={resSuggest}/>
        <div className="mx-0 px-3 px-xl-4">
          <Col xs={"auto"}>
            <div className="header-page-container px-2 px-sm-3 px-xl-4 py-3 py-sm-4 py-xl-5 my-3">
              <Col xs={"auto"}>
                <div className="table-container-title">
                  <h5 className="mb-1">รายละเอียดเครื่องปรับอากาศ</h5>
                </div>
                <div className="table-container-title">
                  <h5 className="mb-1" style={{fontFamily: "SukhumvitSet-Light"}}>Outdoor EMI Filter</h5>
                </div>
              </Col>
            </div>
          </Col>
        </div>
      </div>
      <div className="body-container pt-xl-0">
        <div className="img-container mx-0 px-3 px-xl-4">
          <div className="circuit-container">
            <img
              src={EMIcircuit}
              alt="Background"
              className="background-image"
            />

            <div className="overlay-input input-cx1">
              <div className="input-group-prepend">
                <span className="input-group-text">Cx1</span>
              </div>
              <input
                type="text"
                disabled
                className="form-control"
                id= 'outdoor_cx1'
                value={outdoor?.outdoor_cx1 ?? ''}
              />
              <div className="input-group-append">
                <span className="input-group-text input-group-unit">uF</span>
              </div>
            </div>

            <div className="overlay-input input-cx2">
              <div className="input-group-prepend">
                <span className="input-group-text">Cx2</span>
              </div>
              <input
                type="text"
                disabled
                className="form-control"
                id= 'outdoor_cx2'
                value={outdoor?.outdoor_cx2 ?? ''}
              />
              <div className="input-group-append">
                <span className="input-group-text input-group-unit">uF</span>
              </div>
            </div>

            <div className="overlay-input input-l1">
              <div className="input-group-prepend">
                <span className="input-group-text">L1</span>
              </div>
              <input
                type="text"
                disabled
                className="form-control"
                id= 'outdoor_l1'
                value={outdoor?.outdoor_l1 ?? ''}
              />
              <div className="input-group-append">
                <span className="input-group-text input-group-unit">uF</span>
              </div>
            </div>

            <div className="overlay-input input-cy1">
              <div className="input-group-prepend">
                <span className="input-group-text">Cy1</span>
              </div>
              <input
                type="text"
                disabled
                className="form-control"
                id= 'outdoor_cy1'
                value={outdoor?.outdoor_cy1 ?? ''}
              />
              <div className="input-group-append">
                <span className="input-group-text input-group-unit">uF</span>
              </div>
            </div>

            <div className="overlay-input input-cy2">
              <div className="input-group-prepend">
                <span className="input-group-text">Cy2</span>
              </div>
              <input
                type="text"
                disabled
                className="form-control"
                id= 'outdoor_cy2'
                value={outdoor?.outdoor_cy2 ?? ''}
              />
              <div className="input-group-append">
                <span className="input-group-text input-group-unit">uF</span>
              </div>
            </div>

          </div>
        </div>
      </div>
      <div className="gap-2 justify-content-end d-flex mx-4 py-3">
        <Button type="button" className="search-btn" onClick={() => navigate("/ferrite_suggestion")}>
          ถัดไป
        </Button>
        <Button type="button" className="search-btn" onClick={() => navigate("/indoor_suggestion")}>
          กลับ
        </Button>
      </div>
    </div>
  );
};

export default OutdoorSuggestionPage;

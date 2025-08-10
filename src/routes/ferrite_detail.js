import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Col, Button, Form, Row } from "react-bootstrap";
import Header from "../components/Header";
import Nav from "../components/Nav";
import { AirDeatilContext } from "../components/air_detail_context";
import PowerSupplyImage from "../assets/image/power_supply.png"
import InverterBoardImage from "../assets/image/inverter_board.png"
import FerriteCard from "../components/ferrite_card";
import IndoorBoardImage from "../assets/image/indoor_board.png"

const FerriteDetailPage = (props) => {
  let navigate = useNavigate();

  // const { setAirDetail } = useContext(AirDeatilContext)
  const [air, setAir] = useState({
    air1: '',
    air2: '',
    air3: '',
    air4: '',
    air5: '',
  });

  const saveAirDetail = async () => {
    // let param = {
    //   ...air,
    //   ...evaporator,
    //   ...fanMoter,
    //   ...refrigerant,
    //   ...captubeRefri,
    //   ...exvRefri,
    //   ...txvRefri,
    //   ...compRefri,
    //   ...condensor
    // }
    // console.log('param ==> ', param)
    // setAirDetail(param)
    alert('Save success');
    navigate("/air_test")
  };

  return (
    // <AirDeatilContext.Provider value={{airDeatil, setAirDetail}}>
    <div className="main-bg">
      <Header />
      <Nav page={props.page} />
      <div className="body-container mt-4 pt-5">
        <div className="mx-0 px-3 px-xl-4">
          <Col xs={"auto"} className="position-relative">
            <div className="header-page-container px-2 px-sm-3 px-xl-4 py-3 py-sm-4 py-xl-5 my-3">
              <Col xs={"auto"} className="position-relative">
                <div className="table-container-title">
                  <h5 className="mb-1">รายละเอียดอุปกรณ์</h5>
                </div>
                <div className="table-container-title">
                  <h5
                    className="mb-1"
                    style={{ fontFamily: "SukhumvitSet-Light" }}
                  >
                    Ferrite core position
                  </h5>
                </div>
              </Col>
            </div>
          </Col>
        </div>
      </div>
      <div className="body-container pt-xl-0">
        {/* <div className="img-container mx-0 px-3 px-xl-4"> */}
        <div className="mx-0 px-3 px-xl-4">
          {/* <img
              src={FerriteImage}
              className="ferrite-image"
            /> */}
          <div className="ferrite-container">
            <div className="row overlay-ferrite-input">
              <div className="col">
                <div className="image-wrapper">
                  <img src={PowerSupplyImage} className="ferrite-image" />
                </div>
                {/* <img
              src={FerriteImage}
              className="ferrite-image"
            /> */}

                {/* <FerriteCard title="Ferrite core 1" style={"input-ferrite-1"}/> */}
              </div>
              <div className="col col-md-auto p-0" style={{ width: "50px" }}>
                <div style={{ height: "33%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
              </div>

              <div className="col">
                <FerriteCard title="Ferrite core 1" />
              </div>

              <div className="col col-md-auto p-0" style={{ width: "50px" }}>
                <div style={{ height: "33%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
              </div>

              <div className="col">
                <div className="image-wrapper">
                  <img src={InverterBoardImage}/>
                </div>
                <div style={{ justifyItems: "center"}}>
                  <div
                    style={{width: "1.5px", height: "20px", backgroundColor: "#486076"}}
                  />
                </div>
                <FerriteCard title="Ferrite core 4" />
                <div style={{ justifyItems: "center"}}>
                  <div
                    style={{width: "1.5px", height: "20px", backgroundColor: "#486076"}}
                  />
                </div>
                <div className="image-wrapper">
                  <img src={IndoorBoardImage} className="ferrite-image" />
                </div>
              </div>

              <div className="col col-md-auto p-0" style={{ width: "50px" }}>
                <div style={{ height: "33%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
                <div style={{ height: "20px"}}/>
                <div style={{ height: "33%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
                <div style={{ height: "20px"}}/>
                <div style={{ height: "33%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
              </div>

              <div className="col">
                <FerriteCard title="Ferrite core 2" />
                <div style={{ height: "20px"}}/>
                <FerriteCard title="Ferrite core 3" />
                <div style={{ height: "20px"}}/>
                <FerriteCard title="Ferrite core 5" />
              </div>
              
              <div className="col col-md-auto p-0" style={{ width: "50px" }}>
                <div style={{ height: "33%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
                <div style={{ height: "20px"}}/>
                <div style={{ height: "33%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
                <div style={{ height: "20px"}}/>
                <div style={{ height: "33%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
              </div>

              <div className="col">
                <div className="col3-container">
                  <div className="ferrite-title-container">
                    <h5 className="m-2">Compressor</h5>
                  </div>
                </div>
                <div style={{ height: "20px"}}/>
                <div className="col3-container">
                  <div className="ferrite-title-container">
                    <h5 className="m-2">Fan Motor</h5>
                  </div>
                </div>
                <div style={{ height: "20px"}}/>
                <div className="col3-container">
                  <div className="ferrite-title-container">
                    <h5 className="m-2">Fan Motor</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="justify-content-end d-flex mx-4">
        <Button type="button" className="search-btn" onClick={() => saveAirDetail()}>
          ตกลง
        </Button>
      </div> */}
    </div>
    // </AirDeatilContext.Provider>
  );
};

export default FerriteDetailPage;

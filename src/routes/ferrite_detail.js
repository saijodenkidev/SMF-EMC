import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Col, Button, Form, Row } from "react-bootstrap";
import Header from "../components/Header";
import Nav from "../components/Nav";
import { AirDeatilContext } from "../components/airDetailContext";
import PowerSupplyImage from "../assets/image/power_supply.png"
import InverterBoardImage from "../assets/image/inverter_board.png"
import FerriteCard from "../components/FerriteCard";
import IndoorBoardImage from "../assets/image/indoor_board.png"

const FerriteDetailPage = (props) => {
  let navigate = useNavigate();

  const { airDetail, setAirDetail } = useContext(AirDeatilContext)
  const isAirDetailNotEmpty = airDetail?.ferrite_core_positions > 0
  // const [ferrite, setFerrite] = useState(airDetail?.ferrite_core_positions || initialItems);
  const [core1, setCore1] = useState(isAirDetailNotEmpty ? airDetail?.ferrite_core_positions[0] : {
    name: "core1",
    material: "",
    diameter: '',
    thickness: '',
    length: '',
    number_of_turns: '',
  });
  const [core2, setCore2] = useState(isAirDetailNotEmpty ? airDetail?.ferrite_core_positions[1] : {
    name: "core2",
    material: "",
    diameter: '',
    thickness: '',
    length: '',
    number_of_turns: '',
  });
  const [core3, setCore3] = useState(isAirDetailNotEmpty ? airDetail?.ferrite_core_positions[2] : {
    name: "core3",
    material: "",
    diameter: '',
    thickness: '',
    length: '',
    number_of_turns: '',
  });
  const [core4, setCore4] = useState(isAirDetailNotEmpty ? airDetail?.ferrite_core_positions[3] : {
    name: "core4",
    material: "",
    diameter: '',
    thickness: '',
    length: '',
    number_of_turns: '',
  });
  const [core5, setCore5] = useState(isAirDetailNotEmpty ? airDetail?.ferrite_core_positions[4] : {
    name: "core5",
    material: "",
    diameter: '',
    thickness: '',
    length: '',
    number_of_turns: '',
  });

  const saveAirDetail = async () => {
    const updateAirDetail = {
      ...airDetail,
      ferrite_core_positions: [core1, core2, core3, core4, core5],
    };
    console.log('first', updateAirDetail)
    setAirDetail(updateAirDetail)
    alert('success');
    navigate("/measuring")
  };

  const onChangeValue = (value,id,cardId) => {
    switch (cardId) {
      case 'core1':
        setCore1({ ...core1, [id]: value})
        break;
      case 'core2':
        setCore2({ ...core2, [id]: value})
        break;
      case 'core3':
        setCore3({ ...core3, [id]: value})
        break;
      case 'core4':
        setCore4({ ...core1, [id]: value})
        break;
      case 'core5':
        setCore5({ ...core1, [id]: value})
        break;
      default:
        break;
    }
  };

  return (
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
        <div className="mx-0 px-3 px-xl-4 table-overflow">
          <div style={{ backgroundColor: "#ffffff" }}>
          <div className="ferrite-container">
            <div className="row flex-nowrap overlay-ferrite-input">
              <div className="col" style={{minWidth: '200px'}}>
                <div className="image-wrapper">
                  <img src={PowerSupplyImage} className="ferrite-image" />
                </div>
              </div>
              <div className="col col-md-auto p-0" style={{ width: "50px" }}>
                <div style={{ height: "33%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
              </div>

              <div className="col">
                <FerriteCard
                  cardId="core1"
                  title="Ferrite core 1"
                  value={core1}
                  onChange={onChangeValue}
                />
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
                <FerriteCard
                  cardId="core4"
                  title="Ferrite core 4"
                  value={core4}
                  onChange={onChangeValue}
                />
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
                <div style={{ height: "30%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
                <div style={{ height: "20px"}}/>
                <div style={{ height: "30%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
                <div style={{ height: "20px"}}/>
                <div style={{ height: "30%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
              </div>

              <div className="col">
                <FerriteCard
                  cardId="core2"
                  title="Ferrite core 2"
                  value={core2}
                  onChange={onChangeValue}
                />
                <div style={{ height: "20px"}}/>
                <FerriteCard
                  cardId="core3"
                  title="Ferrite core 3"
                  value={core3}
                  onChange={onChangeValue}
                />
                <div style={{ height: "20px"}}/>
                <FerriteCard
                  cardId="core5"
                  title="Ferrite core 5"
                  value={core5}
                  onChange={onChangeValue}
                />
              </div>
              
              <div className="col col-md-auto p-0" style={{ width: "50px" }}>
                <div style={{ height: "30%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
                <div style={{ height: "20px"}}/>
                <div style={{ height: "30%", alignContent: "center" }}>
                  <div
                    style={{width: "100%", height: "1.5px", backgroundColor: "#486076"}}
                  />
                </div>
                <div style={{ height: "20px"}}/>
                <div style={{ height: "30%", alignContent: "center" }}>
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
      </div>
      <div className="justify-content-end d-flex mx-4 py-3">
        <Button type="button" className="search-btn" onClick={() => saveAirDetail()}>
          ถัดไป
        </Button>
      </div>
    </div>
  );
};

export default FerriteDetailPage;

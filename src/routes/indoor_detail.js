import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Col, Button, Form, Row } from "react-bootstrap";
import Header from "../components/Header";
import Nav from "../components/Nav";
import { AirDeatilContext } from "../components/air_detail_context";
import EMIcircuit from "../assets/image/EMI.png"

const IndoorDetailPage = (props) => {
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
                  <h5 className="mb-1">รายละเอียดเครื่องปรับอากาศ</h5>
                </div>
                <div className="table-container-title">
                  <h5 className="mb-1" style={{fontFamily: "SukhumvitSet-Light"}}>Indoor EMI Filter</h5>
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
            {/* <input type="text" className="overlay-input" placeholder="พิมพ์ข้อความ..." /> */}
            {/* <Form.Group as={Row} className="form-group py-2 overlay-input">
              <Form.Label column sm={4} className="form-label">
                Cx1
              </Form.Label>

              <Form.Control
                list={"data"}
                type="text"
                className="input-circuit"
                // onChange={(e) => setSerial(e.target.value)}
                // value={serial}
              />
            </Form.Group> */}

            <div class="overlay-input input-cx1">
              <div class="input-group-prepend">
                <span class="input-group-text">Cx1</span>
              </div>
              <input
                type="text"
                class="form-control"
                aria-label="Amount (to the nearest dollar)"
              />
              <div class="input-group-append">
                <span class="input-group-text input-group-unit">uF</span>
              </div>
            </div>


            <div class="overlay-input input-cx2">
              <div class="input-group-prepend">
                <span class="input-group-text">Cx2</span>
              </div>
              <input
                type="text"
                class="form-control"
                aria-label="Amount (to the nearest dollar)"
              />
              <div class="input-group-append">
                <span class="input-group-text input-group-unit">uF</span>
              </div>
            </div>

            <div class="overlay-input input-l1">
              <div class="input-group-prepend">
                <span class="input-group-text">L1</span>
              </div>
              <input
                type="text"
                class="form-control"
                aria-label="Amount (to the nearest dollar)"
              />
              <div class="input-group-append">
                <span class="input-group-text input-group-unit">uF</span>
              </div>
            </div>

            <div class="overlay-input input-cy1">
              <div class="input-group-prepend">
                <span class="input-group-text">Cy1</span>
              </div>
              <input
                type="text"
                class="form-control"
                aria-label="Amount (to the nearest dollar)"
              />
              <div class="input-group-append">
                <span class="input-group-text input-group-unit">uF</span>
              </div>
            </div>

            <div class="overlay-input input-cy2">
              <div class="input-group-prepend">
                <span class="input-group-text">Cy2</span>
              </div>
              <input
                type="text"
                class="form-control"
                aria-label="Amount (to the nearest dollar)"
              />
              <div class="input-group-append">
                <span class="input-group-text input-group-unit">uF</span>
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

export default IndoorDetailPage;

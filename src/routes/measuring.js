import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Col, Button, Row, Modal } from "react-bootstrap";
import Header from "../components/Header";
import Nav from "../components/Nav";
import { AirDeatilContext } from "../components/airDetailContext";
import { AirResultContext } from "../components/airResultContext";
import { useGetAxios } from "../hook/useHook";

const MeasuringPage = (props) => {
  let navigate = useNavigate();

  const { airDetail, setAirDetail } = useContext(AirDeatilContext)
  const { airResult, setAirResult } = useContext(AirResultContext)
  // const [ferrite, setFerrite] = useState(airDetail?.ferrite || {});
    const {response, error, loading, execute} = useGetAxios();
  

  useEffect(() => {

    const { data } = response
    console.log('data response ==> ', data)
    if(data){
      setAirResult(data)
      navigate("/indoor_suggestion")
    }

  
  }, [response.data])

  const saveAirDetail = async () => {
    // setAirDetail({...airDetail, ferrite})
    execute({
      emcDetails: { airDetail },
      emcTestResult: {
        id: "string",
        test_standard: "string",
        measuring_point: "string",
        phase: "string",
        test_result_file: "string",
      },
    });
  };


  return (
    <div className="main-bg">
      <Header />
      <Nav page={props.page} />
      <div className="body-container mt-4 pt-5">
        <div className="mx-0 px-3 px-xl-4">
          <Col xs={"auto"}>
            <div className="header-page-container px-2 px-sm-3 px-xl-4 py-3 py-sm-4 py-xl-5 my-3">
              <Col xs={"auto"}>
                <div className="table-container-title">
                  <h5 className="mb-1">มาตาฐานการทดสอบ และ ผลการทดสอบ</h5>
                </div>
              </Col>
            </div>
          </Col>
        </div>
      </div>
      <div className="body-container">
        {/* <div className="mx-0 px-3 px-xl-4"> */}
       <Row style={{ position: 'relative'}} className="px-2 px-sm-3 px-xl-4 mx-0">
       <Col style={{maxWidth: '330px'}} className="measuring-left-container">
          <p>มาตาฐานการทดสอบ</p>
          <p>Measuring point</p>
          <p>Phase</p>
          <p>ผลการทดสอบ</p>
       </Col>
        <Col className="measuring-right-container">
          <p>EN 55014-1:2006 CONDUCTED EMISSION</p>
          <p>Main port</p>
          <p>Neutral to Ground</p>
          <div className="d-flex gap-2">
            <p className="file-test-text">File test result</p>
            <Button type="button" className="search-btn">
              Choose File
            </Button>
          </div>
       </Col>
       </Row>
  {/* </div> */}
      </div>
      <div className="justify-content-between d-flex mx-4 py-3">
        <div className="body-container" style={{paddingLeft: '330px'}}>
          <p className="mb-0 note-text">Note : Main port, Singnal port</p>
          <p className="note-text">Note : Neutral to Ground, Line to Ground, Line to Neutral</p>
        </div>
        <div className="gap-2 d-flex">
        <Button type="button" className="search-btn" onClick={() => saveAirDetail()}>
          ถัดไป
        </Button>
        <Button type="button" className="search-btn" onClick={() => navigate("/ferrite_detail")}>
          กลับ
        </Button>
        </div>
      </div>
        <Modal
          show={loading}
          backdrop="static"
          keyboard="false"
          centered
          id="loading-modal"
        >
        <div className="loader"></div>
      </Modal>
    </div>
  );
};

export default MeasuringPage;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Col, Button } from "react-bootstrap";
import Header from "../components/Header";
import Nav from "../components/Nav";
import TableSpecInput from "../components/TableSpecInput";

const AirTestPage = (props) => {
  let navigate = useNavigate();
  
  const [testTitle, setTestTitle] = useState({
    id_room_temp_db: '',
    id_room_temp_wb: '',
    od_room_temp_db: '',
    od_room_temp_wb: '',
  });
  const [testResult, setTestResult] = useState({
    total_cap: '',
    sensible_cap: '',
    latent_cap: '',
    result_power_input: '',
    result_supply: '',
    result_current: '',
    result_power_factor: '',
    result_eer: '',
    evap_inlet_temp: '',
    evap_outlet_temp: '',
    comp_suction_temp: '',
    comp_shell_temp: '',
    comp_disch_temp: '',
    cond_mid_temp: '',
    cond_outlet_temp: '',
    liquie_low_temp: '',
    comp_suction_pressure: '',
    comp_disch_pressure: '',
    id_air_suppply_temp: '',
    od_air_supply_temp: '',
  });

  const saveTestResult = async () => {
    alert('Save success');
    let param = {
      ...testTitle,
      ...testResult,
    }
    console.log('param ==> ', param)
    navigate("/air_suggestion")
  };

  const handlTestTitleChange = (value,id) => {
    console.log('setTestTitle ==>', value,id)
      setTestTitle(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleTestResultChange = (value,id) => {

  console.log('setTestResult ==> ', value,id);
      setTestResult(prev => ({
      ...prev,
      [id]: value
    }));
  };


  // Example: Fetch mockValue from API when component mounts
    useEffect(() => {
      // Replace with your actual API call
//       const fetchMockValue = async () => {
//         setMockValue({
// air1: '15587645',
// air2: 'SN-15856464',
// air3: 'Fix',
// air4: '16000',
// air5: '88'
//         });
//       };
//       fetchMockValue();
      }, []);
  
  const mockTestTitle = [
    { id: "id_room_temp_db", detail: "Indoor Room Temperature Dry bulb", unit: "°C" },
    { id: "id_room_temp_wb", detail: "Indoor Room Temperature Wet bulb", unit: "°C" },
    { id: "od_room_temp_db", detail: "Outdoor Room Temperature Dry bulb", unit: "°C" },
    { id: "od_room_temp_wb", detail: "Outdoor Room Temperature Wet bulb", unit: "°C" },
  ];
  const mockTestResult = [
    { id: "total_cap", detail: "Total Capacity", unit: "BTU/h" },
    { id: "sensible_cap", detail: "Sensible Heat Capacity", unit: "BTU/h" },
    { id: "latent_cap", detail: "Latent Heat Capacity", unit: "BTU/h" },
    { id: "result_power_input", detail: "Unit Power input", unit: "W" },
    { id: "result_supply", detail: "Unit supply voltage", unit: "V" },
    { id: "result_current", detail: "Unit Current", unit: "A" },
    { id: "result_power_factor", detail: "Unit Power factor", unit: "" },
    { id: "result_eer", detail: "ค่าประสิทธิภาพ", unit: "EER" },
    { id: "evap_inlet_temp", detail: "Evaporator inlet temperature", unit: "°C" },
    { id: "evap_outlet_temp", detail: "Evaporator outlet temperature", unit: "°C" },
    { id: "comp_suction_temp", detail: "Compressor suction temperature", unit: "°C" },
    { id: "comp_shell_temp", detail: "Compressor Shell temperature", unit: "°C" },
    { id: "comp_disch_temp", detail: "Compressor Discharge temperature", unit: "°C" },
    { id: "cond_mid_temp", detail: "Condensor mid temperature", unit: "°C" },
    { id: "cond_outlet_temp", detail: "Condensor outlet temperature", unit: "°C" },
    { id: "liquie_low_temp", detail: "Liquid low temperature", unit: "°C" },
    { id: "comp_suction_pressure", detail: "Compressor suction pressure", unit: "PSI" },
    { id: "comp_disch_pressure", detail: "Compressor discharge pressure", unit: "PSI" },
    { id: "id_air_suppply_temp", detail: "Indoor Air supply temperature", unit: "°C" },
    { id: "od_air_supply_temp", detail: "Outdoor Air supply temperature", unit: "°C" },
  ];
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
                  <h5 className="mb-1">{"รายละเอียดเครื่องปรับอากาศ"}</h5>
                </div>
              </Col>
              <div className="justify-content-start d-flex">
                <Button
                  type="button"
                  className="search-btn"
                  // onClick={() => addStd()}
                >
                  import
                </Button>
              </div>
            </div>
          </Col>
        </div>
      </div>
      <TableSpecInput
        detail={"หัวข้อการทดสอบ"}
        data={mockTestTitle}
        onChange={handlTestTitleChange}
        value={testTitle}
      />
      <TableSpecInput
        detail={"ผลการทดสอบ"}
        data={mockTestResult}
        onChange={handleTestResultChange}
        value={testResult}
      />
      <div className="justify-content-end d-flex mx-4">
        <Button type="button" className="search-btn" onClick={() => saveTestResult()}>
          ตกลง
        </Button>
      </div>
    </div>
  );
};

export default AirTestPage;
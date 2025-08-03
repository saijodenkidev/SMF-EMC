import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Col, Button } from "react-bootstrap";
import Header from "../components/Header";
import Nav from "../components/Nav";
import TableSpecInput from "../components/TableSpecInput";
import { AirDeatilContext } from "../components/air_detail_context";

const AirDetailPage = (props) => {
  let navigate = useNavigate();

  const { setAirDetail } = useContext(AirDeatilContext)
  const [air, setAir] = useState({
    air1: '',
    air2: '',
    air3: '',
    air4: '',
    air5: '',
  });
  const [evaporator, setEvaporator] = useState({
    evap1: '',
    evap2: '',
    evap3: '',
    evap4: '',
    evap5: '',
    evap6: '',
    evap7: '',
    evap8: '',
  });
  const [fanMoter, setFanMoter] = useState({
    fan1: '',
    fan2: '',
    fan3: '',
  });
  const [refrigerant, setFefrigerant] = useState({
    refrigerant_type: '',
    refrigerant_amount: '',
  });
  const [captubeRefri, setCatubeFefri] = useState({
    captube_refri_flow_diameter: '',
    captube_refri_flow_length: '',
  });
  const [exvRefri, setExvFefri] = useState({
    exv_refri_flow_diameter: '',
    exv_refri_flow_position: '',
    exv_refri_flow_model: '',
  });

  const [txvRefri, setTxvFefri] = useState({
    txv_refri_flow_diameter: '',
    txv_refri_flow_position: '',
  });

  const [compRefri, setCompFefri] = useState({
    comp_refri_flow_type: '',
    comp_refri_flow_speed: '',
    comp_refri_flow_model: '',
  });

  const [condensor, setCondensor] = useState({
    cond_fin_pattern: '',
    cond_fin_pitch: '',
    cond_fin_material: '',
    cond_pipe_material: '',
    cond_pipe_diameter: '',
    cond_row_number: '',
    cond_face_area: '',
  });

  const saveAirDetail = async () => {
    let param = {
      ...air,
      ...evaporator,
      ...fanMoter,
      ...refrigerant,
      ...captubeRefri,
      ...exvRefri,
      ...txvRefri,
      ...compRefri,
      ...condensor
    }
    console.log('param ==> ', param)
    setAirDetail(param)
    alert('Save success');
    navigate("/air_test")
  };

  const handlAirChange = (value,id) => {
    console.log('value ==>', value,id)
      setAir(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleEvapChange = (value,id) => {

  console.log('setEvaporator ==> ', value,id);
      setEvaporator(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleFanMotor = (value,id) => {
  console.log('setFan ==> ', value,id);
      setFanMoter(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleRefrigerantr = (value,id) => {
  console.log('setFefrigerant ==> ', value,id);
      setFefrigerant(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleCaptubeRefri = (value,id) => {
  console.log('setFefrigerant ==> ', value,id);
      setCatubeFefri(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleExvRefri = (value,id) => {
  console.log('setExvFefri ==> ', value,id);
      setExvFefri(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleTxvRefri = (value,id) => {
  console.log('setTxvFefri ==> ', value,id);
      setTxvFefri(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleCompRefri = (value,id) => {
  console.log('setCompFefri ==> ', value,id);
      setCompFefri(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleCondensor = (value,id) => {
  console.log('setCondensor ==> ', value,id);
      setCondensor(prev => ({
      ...prev,
      [id]: value
    }));
  };
  
  const mockAirInput = [
    { id: "air1", detail: "รหัส ชื่อรุ่นเครื่องปรับอากาศ", unit: "" },
    { id: "air2", detail: "รหัส หมายเลขเครื่องปรับอากาศ", unit: "" },
    { id: "air3", detail: "ชนิดเครื่องปรับอากาศ Fix , Inverter", unit: "" },
    { id: "air4", detail: "ขนาดทำความเย็น", unit: "btu/h" },
    { id: "air5", detail: "ค่าประสิทธิภาพ", unit: "" },
  ];
  const mockEvapInput = [
    { id: "evap1", detail: "รูปแบบของ Fin", unit: "" },
    { id: "evap2", detail: "Fin option", unit: "" },
    { id: "evap3", detail: "จำนวน Fin", unit: "inch" },
    { id: "evap4", detail: "ชนิดวัสดุของ Fin", unit: "" },
    { id: "evap5", detail: "ชนิดวัสดุท่อสารทำความเย็น", unit: "" },
    { id: "evap6", detail: "ขนาดท่อสารทำความเย็น", unit: "" },
    { id: "evap7", detail: "จำนวนแถวของแผงระบายความเย็น", unit: "" },
    { id: "evap8", detail: "พื้นที่หน้าตัดของแผงระบายความเย็น", unit: "" },
  ];
  const mockFan = [
    { id: "fan1", detail: "ชนิดของมอเตอรพัดลมระบายความเย็น", unit: "" },
    { id: "fan2", detail: "รอบการทำงาน", unit: "RPM" },
    { id: "fan3", detail: "ปริมาณลม", unit: "CFM" },
  ];
  const mockRefrigerant = [
    { id: "refrigerant_type", detail: "ชนิดของสารทำความเย็น", unit: "" },
    { id: "refrigerant_amount", detail: "ปริมาณสารทำความเย็น", unit: "g" },
  ];
  const mockCaptubeRefri = [
    {
      id: "captube_refri_flow_diameter",
      detail: "ขนาด inner diameter",
      unit: "mm.",
    },
    { id: "captube_refri_flow_length", detail: "ความยาว", unit: "Inch" },
  ];
  const mockExvRefri = [
    { id: "exv_refri_flow_diameter", detail: "ขนาด", unit: "mm." },
    { id: "exv_refri_flow_position", detail: "Position", unit: "" },
    { id: "exv_refri_flow_model", detail: "model", unit: "" },
  ];
  const mockTxvRefri = [
    { id: "txv_refri_flow_diameter", detail: "ขนาด", unit: "mm." },
    { id: "txv_refri_flow_position", detail: "Position", unit: "" },
  ];
  const mockCompressorRefri = [
    { id: "comp_refri_flow_type", detail: "ชนิด Fix / Inverter", unit: "mm." },
    { id: "comp_refri_flow_speed", detail: "รอบการทำงาน", unit: "RPS" },
    { id: "comp_refri_flow_model", detail: "Model", unit: "" },
  ];
  const mockCondensor = [
    { id: "cond_fin_pattern", detail: "รูปแบบของ Fin", unit: "" },
    { id: "cond_fin_pitch", detail: "จำนวน Fin", unit: "Inch" },
    { id: "cond_fin_material", detail: "ชนิดวัสดุของ Fin", unit: "" },
    { id: "cond_pipe_material", detail: "ชนิดวัสดุท่อสารทำความเย็น", unit: "" },
    { id: "cond_pipe_diameter", detail: "ขนาดท่อสารทำความเย็น", unit: "" },
    { id: "cond_row_number", detail: "จำนวนแถวของแผงระบายความร้อน", unit: "" },
    {
      id: "cond_face_area",
      detail: "พื้นที่หน้าตัดของแผงระบายความร้้อน",
      unit: "",
    },
  ];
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
                  <h5 className="mb-1">{"รายละเอียดเครื่องปรับอากาศ"}</h5>
                </div>
              </Col>
            </div>
          </Col>
        </div>
      </div>
      <TableSpecInput
        title={"เครื่องปรับอากาศ"}
        data={mockAirInput}
        onChange={handlAirChange}
        value={air}
      />
      <TableSpecInput
        title={"แผงระบายความเย็น (Evaporator)"}
        data={mockEvapInput}
        onChange={handleEvapChange}
        value={evaporator}
      />
      <TableSpecInput
        title={"พัดลมระบายความเย็น"}
        data={mockFan}
        onChange={handleFanMotor}
        value={fanMoter}
      />
      <TableSpecInput
        title={"สารทำความเย็น"}
        data={mockRefrigerant}
        onChange={handleRefrigerantr}
        value={refrigerant}
      />
      <TableSpecInput
        title={"อุปกรณ์ปรับ ค่า Flow Rate ของสารทำความเย็น"}
        subTiltle={"Captube"}
        data={mockCaptubeRefri}
        onChange={handleCaptubeRefri}
        value={captubeRefri}
      />
      <TableSpecInput
        title={"อุปกรณ์ปรับ ค่า Flow Rate ของสารทำความเย็น"}
        subTiltle={"EXV"}
        data={mockExvRefri}
        onChange={handleExvRefri}
        value={exvRefri}
      />
      <TableSpecInput
        title={"อุปกรณ์ปรับ ค่า Flow Rate ของสารทำความเย็น"}
        subTiltle={"TXV"}
        data={mockTxvRefri}
        onChange={handleTxvRefri}
        value={txvRefri}
      />
      <TableSpecInput
        title={"อุปกรณ์ปรับ ค่า Flow Rate ของสารทำความเย็น"}
        subTiltle={"คอมเพรสเซอร์"}
        data={mockCompressorRefri}
        onChange={handleCompRefri}
        value={compRefri}
      />
      <TableSpecInput
        title={"แผงระบายความร้้อน (Condensor)"}
        data={mockCondensor}
        onChange={handleCondensor}
        value={condensor}
      />
      <div className="justify-content-end d-flex mx-4">
        <Button type="button" className="search-btn" onClick={() => saveAirDetail()}>
          ตกลง
        </Button>
      </div>
    </div>
  // </AirDeatilContext.Provider>
  );
};

export default AirDetailPage;

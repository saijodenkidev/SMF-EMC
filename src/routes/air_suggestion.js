import { useEffect } from "react";
import { Col } from "react-bootstrap";
import Header from "../components/Header";
import Nav from "../components/Nav";
import TableSpec from "../components/TableSpec";
// import { AirDeatilContext } from "../components/air_detail_context";

const AirSuggestionPage = (props) => {
  //   const {airDeatil, setAirDetail} = useContext(AirDeatilContext);
  // console.log('airDeatil', airDeatil)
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
  
  const mockAirInput = [
    { id: "air1", detail: "รหัส ชื่อรุ่นเครื่องปรับอากาศ", unit: "", },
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
      <TableSpec
        title={"เครื่องปรับอากาศ"}
        data={mockAirInput}
      />
      <TableSpec
        title={"แผงระบายความเย็น (Evaporator)"}
        data={mockEvapInput}
      />
      <TableSpec
        title={"พัดลมระบายความเย็น"}
        data={mockFan}
      />
      <TableSpec
        title={"สารทำความเย็น"}
        data={mockRefrigerant}
      />
      <TableSpec
        title={"อุปกรณ์ปรับ ค่า Flow Rate ของสารทำความเย็น"}
        subTiltle={"Captube"}
        data={mockCaptubeRefri}
      />
      <TableSpec
        title={"อุปกรณ์ปรับ ค่า Flow Rate ของสารทำความเย็น"}
        subTiltle={"EXV"}
        data={mockExvRefri}
      />
      <TableSpec
        title={"อุปกรณ์ปรับ ค่า Flow Rate ของสารทำความเย็น"}
        subTiltle={"TXV"}
        data={mockTxvRefri}
      />
      <TableSpec
        title={"อุปกรณ์ปรับ ค่า Flow Rate ของสารทำความเย็น"}
        subTiltle={"คอมเพรสเซอร์"}
        data={mockCompressorRefri}
      />
      <TableSpec
        title={"แผงระบายความร้้อน (Condensor)"}
        data={mockCondensor}
      />
    </div>
  );
};

export default AirSuggestionPage;

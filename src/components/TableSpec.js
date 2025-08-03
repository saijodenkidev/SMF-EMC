import { useContext } from "react";
import { Table, Row } from "react-bootstrap";
import { AirDeatilContext } from "./air_detail_context";

function TableSpec({ title, subTiltle, data = [], detail = 'Detail' }) {
  const { airDeatil } = useContext(AirDeatilContext);

    return (
      <>
        {title && <div className="body-container pt-xl-0">
          <div className="mx-0 px-3 px-xl-4">
            <div className="table-title-container">
              <h5 className="m-2">{title}</h5>
            </div>
          </div>
        </div>}
        {subTiltle && (
          <div className="body-container pt-xl-0">
            <div className="mx-0 px-3 px-xl-4">
              <div className="table-subtitle-container">
                <h5 className="mb-0 mt-2 mx-4">{subTiltle}</h5>
              </div>
            </div>
          </div>
        )}
        <div className="body-container pt-xl-0">
          <Row className="mx-0 px-3">
            <div className="table-container px-0 py-0">
              <div className="mx-2 mb-2 table-overflow">
                <Table hover className="mt-3 data-table table-bordered">
                  <thead>
                    <tr>
                      <th>NO</th>
                      <th>{detail}</th>
                      <th>หน่วย</th>
                      <th>ค่า SPEC</th>
                      <th>ค่า แนะนำ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.length ? (
                      data.map((row, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td style={{ width: "25%", textAlign: "left" }}>
                            {row.detail}
                          </td>
                          <td>{row.unit}</td>
                          <td style={{ width: "20%", minWidth: "100px" }}>
                            {airDeatil[row.id]}
                          </td>
                          <td style={{ width: "35%", minWidth: "100px" }}>
                            {row.suggestion}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center">
                          No data
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </div>
          </Row>
        </div>
      </>
    );
}

export default TableSpec;
function FerriteCard({ title, style }) {

    return (
      <div className={`card bg-white border-dark card-container`}>
        <div className="card-header">{title}</div>
        <div className="card-body text-dark p-3">
          <p className="card-text p-1 mb-0 row">
            Material
            <input
              className="col mx-1 p-0"
              onChange={(e) => console.log("onChange ==>", e.target.value)}
            />
          </p>
          <p className="card-text p-1 mb-0 row">
            Diameter
            <input className="col mx-1 p-0" />
          </p>
          <p className="card-text p-1 mb-0 row">
            Tickness
            <input className="col mx-1 p-0" />
          </p>
          <p className="card-text p-1 mb-0 row">
            Length
            <input className="col mx-1 p-0" />
          </p>
          <p className="card-text p-1 mb-0 row">
            Number of turn
            <input className="col mx-1 p-0" />
          </p>
        </div>
      </div>
    );
}

export default FerriteCard;
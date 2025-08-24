function FerriteCard({ title, cardId, value, onChange, disable }) {

    const handleChangeValue = (e) => {
        const {value, id} = e.target
        onChange(value, `${id}_${cardId}`);
    };

    return (
      <div className={`card bg-white border-dark card-container`}>
        <div className="card-header">{title}</div>
        <div className="card-body text-dark p-3">
          <p className="card-text p-1 mb-0 row">
            Material
            <input
                type="text"
                disabled={disable}
                id="material"
                className="col mx-1 p-0"
                value={value?.[`material_${cardId}`] || ''}
                onChange={handleChangeValue}
            />
            <p className="card-unit"/>
          </p>
          <p className="card-text p-1 mb-0 row">
            Diameter
            <input
                type="number"
                disabled={disable}
                id="diameter"
                className="col mx-1 p-0" 
                value={value?.[`diameter_${cardId}`] || ''}
                onChange={handleChangeValue}
            />
            <p className="card-unit">mm.</p>
          </p>
          <p className="card-text p-1 mb-0 row">
            Tickness
            <input
                type="number"
                disabled={disable}
                id="tickness"
                className="col mx-1 p-0"
                value={value?.[`tickness_${cardId}`] || ''}
                onChange={handleChangeValue}
            />
            <p className="card-unit">mm.</p>
          </p>
          <p className="card-text p-1 mb-0 row">
            Length
            <input
                type="number"
                disabled={disable}
                id="length"
                className="col mx-1 p-0"
                value={value?.[`length_${cardId}`] || ''}
                onChange={handleChangeValue}
            />
            <p className="card-unit">mm.</p>
          </p>
          <p className="card-text p-1 mb-0 row">
            Number of turn
            <input
                type="number"
                disabled={disable}
                id="number_of_turn"
                className="col mx-1 p-0"
                value={value?.[`number_of_turn_${cardId}`] || ''}
                onChange={handleChangeValue}
            />
            <p className="card-unit"/>
          </p>
        </div>
      </div>
    );
}

export default FerriteCard;
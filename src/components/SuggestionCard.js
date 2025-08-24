function SuggestionCard({ title, value, cardId, typeAir }) {

    return (
      <div className={`card bg-white border-dark ${title ? 'card-container' : 'suggest-card-container'}`}>
        <div
          className={`card-header suggest-card-header  d-flex ${
            title ? "justify-content-between" : "justify-content-center"
          }`}
        >
          {title && <div>{title}</div>}
          <div>ค่าแนะนำ</div>
        </div>
      {title ? (
        <div className="card-body text-dark p-3">
          <p className="card-text p-1 mb-0 row">
            Material
            <p className="col suggest-card-value" disabled>
              {value?.[`material_${cardId}`] || ''}
            </p>
            <p className="card-unit"/>
          </p>
          <p className="card-text p-1 mb-0 row">
            Diameter
            <p className="col suggest-card-value" disabled>
              {value?.[`diameter_${cardId}`] || ''}
            </p>
            <p className="card-unit">mm.</p>
          </p>
          <p className="card-text p-1 mb-0 row">
            Tickness
            <p className="col suggest-card-value" disabled>
              {value?.[`tickness_${cardId}`] || ''}
            </p>
            <p className="card-unit">mm.</p>
          </p>
          <p className="card-text p-1 mb-0 row ">
            Length
            <p className="col suggest-card-value" disabled>
              {value?.[`length_${cardId}`] || ''}
            </p>
            <p className="card-unit">mm.</p>
          </p>
          <p className="card-text p-1 mb-0 row">
            Number of turn
            <p className="col suggest-card-value" disabled>
              {value?.[`number_of_turn_${cardId}`] || ''}
            </p>
            <p className="card-unit"/>
          </p>
        </div>
      ): (
        <div className="card-body text-dark p-3">
          <p className="card-text p-1 mb-0 row">
            L1
            <p className="col suggest-card-value" disabled>
              {value?.[`${typeAir}_l1`] || ''}
            </p>
            uH
          </p>
          <p className="card-text p-1 mb-0 row">
            Cx1
            <p className="col suggest-card-value" disabled>
              {value?.[`${typeAir}_cx1`] || ''}
            </p>
            uH
          </p>
          <p className="card-text p-1 mb-0 row">
            Cx2
            <p className="col suggest-card-value" disabled>
              {value?.[`${typeAir}_cx2`] || ''}
            </p>
            uH
          </p>
          <p className="card-text p-1 mb-0 row ">
            Cy1
            <p className="col suggest-card-value" disabled>
              {value?.[`${typeAir}_cy1`] || ''}
            </p>
            uH
          </p>
          <p className="card-text p-1 mb-0 row">
            Cy2
            <p className="col suggest-card-value" disabled>
              {value?.[`${typeAir}_cy2`] || ''}
            </p>
            uH
          </p>
        </div>
      )}
      </div>
    );
}

export default SuggestionCard;
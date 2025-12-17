import Button from "./Button";

const ButtonPanel = ({ onButtonClick, onClear, onCalculate }) => {
  return (
    <div className="row g-2">

      {["7", "8", "9", "/"].map((item, index) => (
        <div className="col-3" key={index}>
          <Button
            label={item}
            className={isNaN(Number(item)) ? "btn-warning" : "btn-secondary"}
            onClick={() => onButtonClick(item)}
          />
        </div>
      ))}

      {["4", "5", "6", "*"].map((item, index) => (
        <div className="col-3" key={index}>
          <Button
            label={item}
            className={isNaN(Number(item)) ? "btn-warning" : "btn-secondary"}
            onClick={() => onButtonClick(item)}
          />
        </div>
      ))}

      {["1", "2", "3", "-"].map((item, index) => (
        <div className="col-3" key={index}>
          <Button
            label={item}
            className={isNaN(Number(item)) ? "btn-warning" : "btn-secondary"}
            onClick={() => onButtonClick(item)}
          />
        </div>
      ))}

      <div className="col-3">
        <Button label="0" className="btn-secondary" onClick={() => onButtonClick("0")} />
      </div>
      <div className="col-3">
        <Button label="C" className="btn-danger" onClick={onClear} />
      </div>
      <div className="col-3">
        <Button label="=" className="btn-success" onClick={onCalculate} />
      </div>
      <div className="col-3">
        <Button label="+" className="btn-warning" onClick={() => onButtonClick("+")} />
      </div>

    </div>
  );
};

export default ButtonPanel;
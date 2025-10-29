// Calculator.jsx
import { useState } from "react";
import CalculatorButton from "./CalculatorButton.jsx";
import CalculatorDisplay from "./CalculatorDisplay.jsx";
import styles from "./Calculator.module.css";
function Calculator() {
  const [output, setOutput] = useState("");

  const handleButtonClick = (value) => {
    if (value === "=") {
      try {
        setOutput(eval(output).toString());
      } catch (err) {
        setOutput("error");
      }
    } else if (value === "C") {
      setOutput("");
    } else {
      setOutput(output + value);
    }
  };
  let calcButtonNumbers = [];
  for (let i = 0; i <= 9; i++) {
    calcButtonNumbers.unshift(i);
  }
  let calcButtonText = calcButtonNumbers.concat([
    "+",
    "-",
    "*",
    "/",
    "=",
    ".",
    "C",
  ]);
  return (
    <div className={styles.CoolBorder}>
      <h1>Calculator</h1>
      <CalculatorDisplay output={output}></CalculatorDisplay>
      <div className={styles.ButtonWrapper}>
        {calcButtonText.map((item, index) => (
          <CalculatorButton
            onClick={handleButtonClick}
            buttonText={item}
            key={index}
          ></CalculatorButton>
        ))}
      </div>
    </div>
  );
}

export default Calculator;

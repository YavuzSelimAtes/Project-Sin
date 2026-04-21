export const createEquation = (x, term, numberOfIncrease, increasePeriod, preMonthly) => {
  let equation = 0;
  
  for (let i = numberOfIncrease; i >= 1; i--) {
    if (i === numberOfIncrease) {
      const remainingMonths = term - (numberOfIncrease * increasePeriod);
      equation += (remainingMonths * preMonthly) * ((1 + x) ** i);
    } else {
      equation += (increasePeriod * preMonthly) * ((1 + x) ** i);
    }
  }

  return equation;
};

export const createEquationForManual = (x, term, numberOfIncrease, increasePeriod, increaseRate) => {
  let equation = 0;
  
  for (let i = numberOfIncrease; i >= 0; i--) {
    if (i === numberOfIncrease) {
      const remainingMonths = term - (numberOfIncrease * increasePeriod);
      equation += (remainingMonths * x) * ((increaseRate + 1) ** i);
    } else {
      equation += (increasePeriod * x) * ((increaseRate + 1) ** i);
    }
  }

  return equation;
}

export const findDeliveryMonth = (amount, downPayment, preMonthly, increasePeriod, increaseRate) => {
  let result= 0;
  let preMonths =0;
  for (let i = 0; i <= 10; i++) {
      result += (increasePeriod * preMonthly) * ((increaseRate + 1) ** i);
      preMonths += increasePeriod
      while(result > (amount *0.4) -downPayment)
      {
        result -= preMonthly * ((increaseRate + 1) ** i)
        preMonths--;
        if(result < (amount *0.4) -downPayment){
          preMonths++;
          return preMonths;
        }
        else if(result == (amount *0.4) -downPayment) return preMonths;
      }
  }
}

export const findTotalTerm = (amount, downPayment, preMonthly, increasePeriod, increaseRate) => {
  let result= 0;
  let Months =0;
  for (let i = 0; i <= 100; i++) {
      result += Math.floor((increasePeriod * preMonthly) * ((increaseRate + 1) ** i));
      Months += increasePeriod
      while(result > amount - downPayment)
      {
        result -= Math.floor((preMonthly * ((increaseRate + 1) ** i)));
        Months--;
        if(result <= amount - downPayment){
          const final = Math.floor((amount - downPayment - result) + (preMonthly * ((increaseRate + 1) ** i)));    
          return [final,Months];
        }
      }
  }
}

export const findOfVariable = (equationFunction, targetValue) => {
  
  let lowValue = 0;
  let highValue = targetValue;
  let desiredValue = targetValue/22;
  for (let i = 0; i < 100; i++) {
    const value = equationFunction(desiredValue);
    if (Math.abs(value - targetValue) < 0.0001) return desiredValue;

    if (value > targetValue) highValue = desiredValue;
    else lowValue = desiredValue;
    
    desiredValue = (lowValue + highValue) / 2;
  }
  return desiredValue;
};
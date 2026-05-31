export const bankersRound = (value: number, decimal = 2): number => {
  const factor = Math.pow(10, decimal);
  const scaledValue = value * factor;
  const floorValue = Math.floor(scaledValue);
  const diffValue = scaledValue - floorValue;

  if (Math.abs(diffValue - 0.5) < 0.00000001) {
    const roundedValue = floorValue % 2 === 0 ? floorValue : floorValue + 1;
    return roundedValue / factor;
  }

  return Math.round(scaledValue) / factor;
};

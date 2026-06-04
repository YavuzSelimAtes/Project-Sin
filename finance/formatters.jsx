export const parseMoney = (formattedValue) => {
  if (!formattedValue) return 0;

  let strVal = formattedValue.toString();
  strVal = strVal.replace(/\./g, "");
  strVal = strVal.replace(",", ".");
  return Math.floor(Number.parseFloat(strVal));
};

export const formatMoney = (value) => {
  if (!value && value !== 0) return "";
  const integerValue = Math.floor(Number(value));
  return integerValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

export const generateMonthOptions = () => {
  const allMonthNames = [
    "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
  ];

  const options = [];
  const today = new Date();
  today.setDate(1);
  const range = 5;

  for (let i = range; i <= 24; i++) {
    const targetDate = new Date(today);
    targetDate.setMonth(today.getMonth() + i);
    const monthVal = targetDate.getMonth() + 1;
    const yearVal = targetDate.getFullYear();
    options.push({
      value: `${yearVal}-${monthVal}`, 
      label: `${allMonthNames[targetDate.getMonth()]} ${yearVal}`,
      month: monthVal,
      year: yearVal
    });
  }
  return options;
};

export const generateDrawOptions = () => {
  const groups = [
    "30 Kişilik (6-12 ay arası teslim)",
    "60 Kişilik (6-24 ay arası teslim)",
    "120 Kişilik (6-48 ay arası teslim)"
  ];

  return groups.map((label, index) => ({
    value: String(index),
    label: label
  }));
};
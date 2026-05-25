const Dropdown = ({
  options = [],
  value,
  onChange,
  name,
}) => {
  return (
    <select
      name={name}
      value={value}
      onChange={onChange}
      className="
        px-4
        py-3
        rounded-xl
        border
        border-gray-300
        bg-white
        outline-none
        w-full
      "
    >
      {options.map((option) => (
        <option
          key={option.value}
          value={option.value}
        >
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Dropdown;
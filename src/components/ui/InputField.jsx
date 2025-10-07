const InputField = ({ label, ...props }) => (
    <div>
      {label && <label className="block text-sm mb-1">{label}</label>}
      <input
        {...props}
        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
  
  export default InputField;
  
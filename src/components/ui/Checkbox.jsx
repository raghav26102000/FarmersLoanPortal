const Checkbox = ({ label }) => (
    <label className="flex items-center space-x-2 text-gray-600">
      <input type="checkbox" className="accent-blue-600" />
      <span>{label}</span>
    </label>
  );
  
  export default Checkbox;
  
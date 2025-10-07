const Button = ({ children, className = "", ...props }) => (
    <button
      {...props}
      className={`bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-md py-2 transition ${className}`}
    >
      {children}
    </button>
  );
  
  export default Button;
  
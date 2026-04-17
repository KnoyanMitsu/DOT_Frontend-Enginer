import React from "react";
import PropTypes from "prop-types";

Button.prototype = {
  disabled: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

function Button({ disabled, onClick, children }) {
  return (
    <button
      type="button"
      disabled={disabled}
      className="bg-secondary disabled:bg-secondary/50 p-3 text-text rounded-2xl"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;

import PropTypes from 'prop-types';
function Button({ isDisabled, children, version, type,}) {


    return (
        <button
            type={type}
            className={`btn btn-${version} ${isDisabled ? "disabled" : ""}`}
            disabled={isDisabled}
        >
            {children}
        </button>
    );
}

Button.defaultProps = {
    isDisabled: false,
    version: "primary",
    type: "button",
};

Button.propTypes = {
    isDisabled: PropTypes.bool,
    children: PropTypes.node.isRequired,
    version: PropTypes.string,
    type: PropTypes.string,
};

export default Button;
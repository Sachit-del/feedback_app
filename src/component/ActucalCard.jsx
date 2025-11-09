import PropType from 'prop-types';

function ACTCard({children, reverse}) {
  return (
    <div className={`card ${reverse ? 'reverse' : ''}`}>
      {children}
    </div>
  );
}
ACTCard.defaultProps = {
  reverse: false,
};
ACTCard.propTypes = {
  Children: PropType.node.isRequired,
  reverse: PropType.bool,

}
export default ACTCard;
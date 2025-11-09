import  propType from 'prop-types';
import { useContext } from "react";
import FeedbackContext from "./context/FeedbackContext";
function FeedbackStatus( ) {
const { feedback } = useContext(FeedbackContext);
let average = feedback.reduce((acc, cur) => {
    return acc + cur.rating;
}, 0) / feedback.length;

    return (
        <div className="feedback-status">
        
            <h4>Total Feedback: {feedback.length}</h4>
            <h4>Average Rating: {isNaN(average)? 0 : average.toFixed(1)}</h4>

        </div>
    );
}


FeedbackStatus.PropTypes = {
    feedback: propType.array.isRequired,
};

export default FeedbackStatus;
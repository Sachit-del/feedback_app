import { Children, use, useState } from "react";
import ACTCard from "./ActucalCard"; 
import PropType from 'prop-types';
import feedbackinfo from "./data/info";
import { FaTimes , FaEdit } from 'react-icons/fa';
import { useContext } from "react";
import FeedbackContext from "./context/FeedbackContext";
import Button from "./Button";


function Card({ feedback }) {
const { deleteFeedback , editFeedback } = useContext(FeedbackContext);


    return (<>
        <div className="container">
            <ACTCard reverse={false}>

  <div className="num-display">{feedback.rating}</div>
  <button className="close">
   <FaTimes color="green" onClick={() => {deleteFeedback(feedback.id)}} />

  </button>
  <button onClick={() => editFeedback(feedback)} className="edit">
    <FaEdit color="green" />
  </button>

  <div className="text-display">{feedback.text}</div>
        </ACTCard>
    </div>
  </>
  );
};
feedbackinfo.propTypes = {
  id: PropType.number.isRequired};

export default Card;

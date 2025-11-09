import { useState , useContext, useEffect } from "react";
import ACTCard from "./ActucalCard";
import Button from "./Button";
import RatingSelect from "./RatingSelect";
import FeedbackContext from "./context/FeedbackContext";

function FeedbackForm() {
  const { addFeedback, Feedbackedit , updateFeedback } = useContext(FeedbackContext);
  const [text, setText] = useState('');
  const [disabled, setDisabled] = useState(true);
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(10);

useEffect(() => {
    if(Feedbackedit.edit === true){
        setDisabled(false);
        setText(Feedbackedit.item.text);
        setRating(Feedbackedit.item.rating);
    } else {
        // Reset form when not in edit mode
        setText('');
        setRating(10);
        setDisabled(true);
        setMessage('');
    }
}, [Feedbackedit]);
const texthandle = (e) => {
  const input = e.target.value;
  setText(input);

  const trimmed = input.trim();
  if (trimmed === '') {
    setDisabled(true);
    setMessage("at least 10 characters");
  } else if (trimmed.length <= 10) {
    setDisabled(true);
    setMessage("at least 10 characters");
  } else {
    setDisabled(false);
    setMessage("");
  }
};

const handleSubmit = (e) => {
  e.preventDefault();

  if (text.trim().length > 10) {
    const newFeedback = {
      text,
      rating,
    };  
    if(Feedbackedit.edit === true){
      updateFeedback(Feedbackedit.item.id, newFeedback);
    } else {
      addFeedback(newFeedback);
    }
    // Reset form after submission
    setText('');
    setRating(10);
    setDisabled(true);
    setMessage('');
  }
};

return (    <div>

<ACTCard>
<form onSubmit={handleSubmit}>
    <h3>Feedback Form</h3>
    <RatingSelect select={setRating} selected={rating} />
        <div className="input-group">

<input 
  onChange={texthandle} 
  type="text"  
  placeholder="hi"
  value={text}
/>
<Button type="submit" version="primary" isDisabled={disabled} >Send</Button>

        </div>
{message && <div className="message">{message}</div>}
</form>
</ACTCard>


    </div>
);

}
export default FeedbackForm;
import { createContext,useState ,useEffect} from "react";
import {v4 as uuidv4} from 'uuid';

const FeedbackContext = createContext();
export const FeedbackProvider = ({children}) => {

    const [feedback, setFeedback] = useState([
        
]);

const[Feedbackedit, setFeedbackedit] = useState({
  item:{},
  edit:false
});
useEffect(() => {
  fetchFeedback();
}, []);

const fetchFeedback = async () => {
  const response = await fetch('/feedback?_sort=id&_order=desc');
  const data = await response.json();
  setFeedback(data);

};

const addFeedback = async (newFeedback) => {
  const response = await fetch('/feedback', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(newFeedback)
  });
  const data = await response.json();

  setFeedback([data, ...feedback]);
}
const deleteFeedback = async (id) => {
if(window.confirm('Are you sure you want to delete?')){
  await fetch(`/feedback/${id}`, {
    method: 'DELETE'    
  });
  setFeedback(feedback.filter((item) => item.id !== id));
}}
const updateFeedback = async (id, updItem) => {
  const response = await fetch(`/feedback/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(updItem)
  });
  const data = await response.json();

  setFeedback(
    feedback.map((item) => (item.id === id ? {...item, ...data} : item))
  );
  // Reset edit state after update
  setFeedbackedit({
    item: {},
    edit: false
  });
}
 
const editFeedback = (item) => {
  setFeedbackedit({
    item,
    edit: true
  });
}



    return (
        <FeedbackContext.Provider value={{

feedback,
Feedbackedit,

updateFeedback,
deleteFeedback, 
addFeedback,
editFeedback,
        }}>
            {children}
        </FeedbackContext.Provider>
    )



}
export default FeedbackContext;
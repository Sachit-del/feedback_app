import { motion, AnimatePresence } from "framer-motion";
import Card from "./Card";
import { useContext } from "react";
import FeedbackContext from "./context/FeedbackContext";

const FeedbackList = () => {
const { feedback } = useContext(FeedbackContext);
  if (!Array.isArray(feedback) || feedback.length === 0) {
    return <p>No Feedback Yet</p>;
  }

  return (
    <div className="feedback-list">
      <AnimatePresence>
        {feedback.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card
              feedback={item}
              handleDelete={() => handleDelete(item.id)}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FeedbackList;

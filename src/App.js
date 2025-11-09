
import './App.css';
import{ BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import FeedbackList from './component/feedbacklist';
import feedbackinfo from './component/data/info';
import FeedbackStatus from './component/feedbackstatus';
import FeedbackForm from './component/FeedbackForm';
import About from './component/pages/about';
import { FeedbackProvider } from './component/context/FeedbackContext';
import AboutLink from './component/aboutlink';

import PropTypes from 'prop-types';

function App() {


  
  return (<FeedbackProvider>
    <Router>
    <div className='container'>
      <Routes>
      <Route  exact path='/' element={ <>
      <FeedbackForm  />
      <FeedbackStatus   />
      <FeedbackList  />
      </>}/>

  
      <Route path='/about' element={<About />} />
    </Routes>

      
  </div>
          <AboutLink />
    </Router>

    </FeedbackProvider>
  );
}
feedbackinfo.propTypes = {
  id: PropTypes.number.isRequired,
  user: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
  text: PropTypes.string.isRequired,
};

export default App;

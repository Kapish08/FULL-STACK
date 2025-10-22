
import './App.css';
import Navbar from './Navbar.jsx';
import Headerimage from "./Headerimage.jsx";
import FeaturedArticleList from './FeaturedArticleList.jsx';
import Articlebtn from './article-btn.jsx';
import FeaturedTutorialsList from './FeaturedTutorialList.jsx';
import Tutorialbtn from './tutorial-btn.jsx';
import Newsletter from './Newsletter.jsx';
import Footer from './footer.jsx';


function App() {
  return (
    <div>
      <Navbar />
      <Headerimage />
      <FeaturedArticleList />
      <Articlebtn />
      <FeaturedTutorialsList />
      <Tutorialbtn />
      <Newsletter />
      <Footer />

    
      
    </div>
  );
}

export default App;

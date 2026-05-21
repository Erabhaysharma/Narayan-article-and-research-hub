import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home";   // your home page component
import Auth from "./pages/auth";
import PublicLayout from "./layout/public_layout.jsx";
import AuthLayout from "./layout/auth_layout.jsx";
import WriteNewArticle from "./pages/create_article.jsx";
import SearchOverlay from "./components/Search/SearchOverlay.jsx"
import  Article from "./pages/Article.jsx"
import UserDashboard from "./pages/user/user_dashboard.jsx"

function App() {
  return (
    
    <Router>
      <SearchOverlay/>

      <Routes>
        {/* Home Route */}
          <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/article/:id" element={<Article/>}/>
          
          <Route path="/writenew" element={<WriteNewArticle/>}/>
          </Route>

          <Route element={<AuthLayout />}>
          <Route path="/auth" element={<Auth/>}/>
          <Route path="/dashboard" element={<UserDashboard/>}/>
          </Route>
        
        

        {/* Example other route */}
        {/* <Route path="/about" element={<About />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
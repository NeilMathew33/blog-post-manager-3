import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router';
import AddPost from './Components/AddPost';
import ViewAllPosts from './Components/ViewAllPosts';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<AddPost/>} />
      <Route path="/" element={<ViewAllPosts/>} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;

import CreateProd from './admin/createProd';
import ProductDashboard from './admin/dashboard';
import EditProfile from './admin/editProd';
import './App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductDashboard />} />
        <Route path="/create" element={<CreateProd />} />
        <Route path="/edit" element={<EditProfile />} />
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;

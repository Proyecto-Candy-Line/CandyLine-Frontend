import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';

//ADMIN
import PanelAdmin from "./pages/admin/PanelAdmin.jsx";

//SELLER
import PanelSeller from "./pages/seller/PanelSeller.jsx";

//LAYOUTS
import LayoutPublic from "./layouts/LayoutPublic.jsx";
import LayoutAdmin from "./layouts/LayoutAdmin.jsx";
import LayoutSeller from "./layouts/LayoutSeller.jsx";
import LayoutCourier from "./layouts/LayoutCourier.jsx";

//PUBLIC
import PageHome from "./pages/public/PageHome.jsx";

//AUTH
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProtectedRoutes from "./pages/auth/ProtectedRoutes.jsx";
import Dashboard from "./pages/auth/Dashboard.jsx";
import Login from "./pages/auth/Login.jsx";

const App = () => {
    return (
        <Router>
            <>
                <ToastContainer />
                <Routes>
                    <Route path="/" element={<LayoutPublic />}>
                        <Route index element={<PageHome />} />
                        <Route path="/login" element={<Login />} />
                    </Route>
                    <Route element={<ProtectedRoutes />}>
                        <Route path="/admin" element={<LayoutAdmin />}>
                            <Route index element={<Dashboard />} />
                            <Route path="panel" element={<PanelAdmin />} />
                            <Route path="info" element={<Dashboard />} />
                            <Route path="categories" element={<CategoryAll />} />
                            <Route path="categories/create" element={<CategorStore />} />
                            <Route path="categories/edit/:id" element={<CategoryUpdate />} />
                        </Route>
                        <Route path="/sellers" element={<LayoutSeller />}>
                            <Route path="panel" element={<PanelSeller />} />
                        </Route>  
                        <Route path="/couriers" element={<LayoutCourier />}>
                            <Route path="panel" element={<PanelCourier />} />
                        </Route>            
                    </Route>
                </Routes>
            </>
        </Router>
    );
};

export default App;

import { useNavigate } from 'react-router-dom';
import AuthUser from '../pageauth/AuthUser';

const PageHome = () => {
    const { getRole, getToken } = AuthUser(); 
    const navigate = useNavigate();

    const handleExploreClick = () => {
        if (!getToken()) {
            navigate('/login');
        } else if (getRole() === 'administrador') {
            navigate(`/admin/challenge`);
        } else if (getRole() === 'vendedor') {
            navigate(`/seller/sales`);
        } else {
            navigate(`/user/category/:categoryId/challenges`);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8 text-center">
                    <h1 className="mb-4">¡Bienvenido a el sistema de Candy Line!</h1>
                    <p className="lead">
                        Gestiona tus ventas, administra tus productos y lleva un control detallado de tu negocio.
                    </p>
                    <button
                        onClick={handleExploreClick}
                        className="btn btn-primary btn-lg mt-3 mb-3"
                    >
                        Gestionar ventas
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PageHome;
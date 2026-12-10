import React, { useEffect, useState } from "react";
import AuthUser from "./AuthUser";
import { NavLink } from "react-router-dom";

const Dashboard = () => {
    const { getRole, getUser } = AuthUser();
    const [role, setRole] = useState("");
    const [user, setUser] = useState({});

    useEffect(() => {
        const role = getRole();
        const user = getUser();
        setRole(role);
        setUser(user);
    }, []);

    return (
        <div className="container mt-4">
            <h1 className="text-center">Panel Principal</h1>
            <div className="mt-4">
                <div className="d-flex justify-content-center mb-5" >
                    <div className="card pt-2" style={{ width: "40%" }}>
                        <div className="card-body">
                            <h5 className="card-title">Información del Usuario</h5>
                            <p><strong>Nombre de usuario:</strong> {user.username}</p>
                            <p><strong>Rol:</strong> {role}</p>
                        </div>
                    </div>
                </div>
                {role === "administrador" ? (
                    <div>
                        <h2 className="text-center">Bienvenido, Administrador: {getUser()?.username}</h2>
                        <div className="row mt-4">
                            <div className="col-md-4">
                                <div className="card">
                                    <div className="card-body">
                                        <h5 className="card-title">Gestionar usuarios</h5>
                                        <p className="card-text">Administra los usuarios registrados en la plataforma.</p>
                                        <NavLink to="/admin/user" className="btn btn-primary">Explorar</NavLink>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card">
                                    <div className="card-body">
                                        <h5 className="card-title">Gestionar categorías</h5>
                                        <p className="card-text">Administra las categorías disponibles para los retos.</p>
                                        <NavLink to="/admin/category" className="btn btn-primary">Explorar</NavLink>
                                    </div>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                ) : role === "vendedor" ? (
                    <div>
                        <h2 className="text-center">Bienvenido, Vendedor: {getUser()?.username}</h2>
                        <div className="row mt-4">
                            <div className="col-md-4">
                                <div className="card">
                                    <div className="card-body">
                                        <h5 className="card-title">Gestionar ventas</h5>
                                        <p className="card-text">Administra las ventas y el inventario de productos.</p>
                                        <NavLink to="/seller/sales" className="btn btn-primary">Explorar</NavLink>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card">
                                    <div className="card-body">
                                        <h5 className="card-title">Ver Categorias</h5>
                                        <p className="card-text">Explora una serie de categorias disponibles.</p>
                                        <NavLink to="/user/category" className="btn btn-primary">Explorar</NavLink>
                                    </div>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                ) : (
                    <p className="text-center">Cargando...</p>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
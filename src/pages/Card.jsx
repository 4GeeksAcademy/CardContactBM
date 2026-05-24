import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import avatar from "../assets/img/avatar.svg"
import { Link } from "react-router-dom"

export const Card = ({ contact }) => {
    const { dispatch, store } = useGlobalReducer();
    const handleDelete = () => {
        fetch(`${store.api_url}/agendas/belkisale/contacts/${contact.id}`, {
            method: "DELETE"
        })
            .then(res => {
                if (res.ok) {
                    dispatch({ type: "delete_contact", payload: contact.id });
                } else {
                    console.error("No se pudo eliminar el contacto");
                }
            })
            .catch(err => console.error("Error en DELETE:", err));
    };

    return (
        <div className="m-3">
            <div className="p-2 justify-content-evenly">
                <div className="row col-12 d-flex justify-content-center border border-dark-subtle">
                    <div className="col-2 mt-4">
                        <img className="rounded-circle mb-4" src={avatar} alt={contact.name} style={{ width: "110px", height: "110px" }} />
                    </div>
                    <div className="col-8 justify-content-center mt-2">
                        <h5 className="">{contact.name}</h5>

                        <p className="text-muted mb-1">
                            <i className="fas fa-map-marker-alt me-3"></i>{contact.address}
                        </p>
                        <p className="text-muted mb-1">
                            <i className="fas fa-phone me-3"></i>{contact.phone}
                        </p>
                        <p className="text-muted mb-1">
                            <i className="fas fa-envelope me-3"></i>{contact.email}
                        </p>
                    </div>
                    <div className="col-2 mt-2">
                        <Link to={`/update_contact/${contact.id}`} className="btn btn-link text-dark">
                            <i className="fas fa-pencil-alt"></i>
                        </Link>
                        <button className="btn btn-link text-dark p-0" onClick={handleDelete}>
                            <i className="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
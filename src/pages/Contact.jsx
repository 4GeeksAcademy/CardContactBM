import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Card } from "./Card.jsx";
import { useEffect } from "react";

export const Contact = () => {
    const { store, dispatch } = useGlobalReducer();

    useEffect(() => {
        fetch(`${store.api_url}/agendas/belkisale/contacts`)
            .then((response) => {
                if (response.status === 404) {
                    console.log("La agenda no existe. Creando agenda 'belkisale'...");
                    
                    return fetch(`${store.api_url}/agendas/belkisale`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        }
                    })
                    .then((res) => {
                        if (!res.ok) {
                            throw new Error("No se pudo crear la agenda de forma automática");
                        }
                        return res.json();
                    })
                    .then(() => {
                        return { contacts: [] };
                    });
                }
                
                return response.json();
            })
            .then((data) => {
                if (data && data.contacts) {
                    dispatch({ type: "set_contacts", payload: data.contacts });
                } else {
                    dispatch({ type: "set_contacts", payload: [] });
                }
            })
            .catch((error) => console.error("Error en la sincronización:", error));
    }, [store.api_url, dispatch]);

    return (
        <div className="container">
            <h1 className="text-center my-4">Contacts</h1>
            {Array.isArray(store.contacts) && store.contacts.length > 0 ? (
                store.contacts.map((contact) => (
                    <Card key={contact.id} contact={contact} />
                ))
            ) : (
                <p className="text-center text-muted">No hay contactos en esta agenda. ¡Agrega uno nuevo!</p>
            )}
        </div>
    );
};


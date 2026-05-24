// Import necessary components from react-router-dom and other parts of the application.
import { Link, useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";  // Custom hook for accessing the global state.
import { useState, useEffect } from "react";
import avatar from "../assets/img/avatar.svg"

export const AddContact = () => {
  // Access the global state and dispatch function using the useGlobalReducer hook.
  const { store, dispatch } = useGlobalReducer()
  const navigate = useNavigate();
  const { id } = useParams();
  const [data, setData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    image: "",
  });

  useEffect(() => {
    if (id && store.contacts) {
      const contactToEdit = store.contacts.find((c) => c.id === parseInt(id));
      if (contactToEdit) {
        setData(contactToEdit);
      }
    }
  }, [id, store.contacts]);

const AddContactCard = async () => {
    try {
      const response = await fetch(`${store.api_url}/agendas/belkisale/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          address: data.address,
          phone: data.phone
        })
      });
      
      if (response.ok) {
        const newContact = await response.json();
        dispatch({ type: "add_contact", payload: newContact });
        navigate("/");
      } else {
        console.log("Error al guardar");
      }
    } catch (error) {
      console.log("Error de POST:", error);
    }
  };

  const UpdateContactCard = async () => {
    try {
      const response = await fetch(`${store.api_url}/agendas/belkisale/contacts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          address: data.address,
          phone: data.phone
        })
      });

      if (response.ok) {
        const updatedContact = await response.json();
        dispatch({ type: "update_contact", payload: updatedContact });
        navigate("/");
      } else {
        console.log("Error al actualizar");
      }
    } catch (error) {
      console.log("Error PUT:", error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      UpdateContactCard();
    } else {
      AddContactCard();
    }
  };

  return (
    <>
      <div className="container">
        <h1 className="text-center"> {id ? "Edit Contact" : "Add New Contact"}</h1>

        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-12">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control"
              onChange={(e) => setData({ ...data, name: e.target.value.toUpperCase() })}
              value={data.name} required />
          </div>
          <div className="col-md-12">
            <label className="form-label">Email</label>
            <input type="text" className="form-control" onChange={(e) => setData({ ...data, email: e.target.value })}
              value={data.email} required />
          </div>

          <div className="col-12">
            <label className="form-label">Address</label>
            <input type="text" className="form-control" onChange={(e) => setData({ ...data, address: e.target.value })}
              value={data.address} required />
          </div>

          <div className="col-md-12">
            <label className="form-label">Phone</label>
            <input type="text" className="form-control" onChange={(e) => setData({ ...data, phone: e.target.value })}
              value={data.phone} required />
          </div>

          <div className="col-12 ">
            <button type="submit" className="btn btn-primary col-12">Save</button>
          </div>

        </form>
        <Link to="/">
          <p className="">Or get back to contacts</p>
        </Link>
      </div>
    </>
  )
};

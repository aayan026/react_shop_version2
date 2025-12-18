import { useContext, useState } from "react"
import type { PropsItem } from "../../types"
import AdminFormChange from "./AdminFormChange"
import { MyContext } from "../../App"

function AdminItem({ product_name, product_price, product_description, url, id }: PropsItem) {
    const [formVisible, setFormVisible] = useState(false)
    const { dispatch } = useContext(MyContext)

    async function handleDelete(ev:any) {
    const res=await fetch(`http://localhost:5000/delete-admin/${id}`,{
        method:"DELETE"
    });
    dispatch({type:'DELETE_PRODUCT',payload:id})
}
    return (
        <li>
            <img src={url} alt={product_name} />
            <h2>{product_name}</h2>
            <p>{product_description}</p>
            <p>{product_price}</p>
            <button onClick={() => setFormVisible(!formVisible)}>EDIT</button>
            {formVisible && <AdminFormChange  
            product_name={product_name}
            product_price={product_price}
            product_description={product_description}
            url={url}
            id={id}
            closeForm={()=>setFormVisible(false)}/>}
            <button onClick={handleDelete}>delete</button>
        </li>
    )
}

export default AdminItem

import { useEffect, useState } from "react";
import { AiFillCloseSquare } from "react-icons/ai";
import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

function CreateProduct(props) {
    const { onReload } = props; 

    const [categoryProduct, setCaregoryProduct] = useState([]);
    const [data, setData] = useState({});
    const [modal, setModal] = useState(false);

    useEffect(() => {
        fetch('https://database-1-1qin.onrender.com/categories')
            .then(res => res.json())
            .then(data => {
            setCaregoryProduct(data);
            })
    }, []);

    const handleModal = () => {
        setModal(e => !e);
    }

    const handleChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setData({
            ...data,
            [name]: value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch('https://database-1-1qin.onrender.com/products', {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data),
        })
            .then(res => res.json())
            .then(data => {
                if (data){
                    setModal(false);
                    Swal.fire({
                    title: "Drag me!",
                    icon: "success",
                    draggable: true
                    });
                    onReload();
                }
            })
    }

    return (
        <>
        <button onClick={handleModal}>Create a new product</button>

        {modal && (
            <div className="modal" onClick={handleModal}>
                <form className="addProduct" action="" onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()}>
                    <table>
                        <tbody>
                            <tr>
                                <td>Title</td>
                                <td>
                                    <input type="text" name="title" onChange={handleChange} required/>
                                </td>
                            </tr>
                            {categoryProduct.length > 0 && (
                                <tr>
                                    <td>Category</td>
                                    <td>
                                        <select name="category" onChange={handleChange}>
                                            <option value="default">Default</option>
                                            {categoryProduct.map((item, index) => (
                                                <option key={index} value={item}>{item}</option>
                                            ))}
                                        </select>
                                    </td>
                                </tr>
                            )}
                            <tr>
                                <td>Price</td>
                                <td>
                                    <input type="text" name="price" onChange={handleChange} required/>
                                </td>
                            </tr>
                            <tr>
                                <td>Discount Percentage</td>
                                <td>
                                    <input type="text" name="discountPercentage" onChange={handleChange} required/>
                                </td>
                            </tr>
                            <tr>
                                <td>Stock</td>
                                <td>
                                    <input type="text" name="stock" onChange={handleChange} required/>
                                </td>
                            </tr>
                            <tr>
                                <td>Thumbnail</td>
                                <td>
                                    <input type="text" name="thumbnail" onChange={handleChange} required/>
                                </td>
                            </tr>
                            <tr>
                                <td>Description</td>
                                <td>
                                    <textarea rows={4} name="description" onChange={handleChange} required></textarea>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div className="addProduct__btn-close" onClick={handleModal}>
                        <AiFillCloseSquare />
                    </div>
                    <input type="submit" value="Create" onSubmit={handleSubmit} />
                </form>
            </div>
        )}
        </>
    )
}
export default CreateProduct;
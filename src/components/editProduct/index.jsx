import { useEffect, useState } from "react";
import { AiFillCloseSquare } from "react-icons/ai";
import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

function EditProduct(props) {
    const { item, onReload } = props;

    const [categoryProduct, setCaregoryProduct] = useState([]);
    const [data, setData] = useState(item);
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
        Swal.fire({
            title: "Do you want to save the changes?",
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: "Save",
            denyButtonText: `Don't save`
        }).then((result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isConfirmed) {
                fetch(`https://database-1-1qin.onrender.com/products/${item.id}`, {
                    method: "PATCH",
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(data),
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data) {
                            setModal(false);
                            onReload();
                        }
                    })
                Swal.fire("Saved!", "", "success");
            } else if (result.isDenied) {
                Swal.fire("Changes are not saved", "", "info");
            }
        });
    }

    return (
        <>
            <button onClick={handleModal}>Edit</button>

            {modal && (
                <div className="modal" onClick={handleModal}>
                    <form className="addProduct" action="" onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()}>
                        <table>
                            <tbody>
                                <tr>
                                    <td>Title</td>
                                    <td>
                                        <input type="text" name="title" value={data.title} onChange={handleChange} required />
                                    </td>
                                </tr>
                                {categoryProduct.length > 0 && (
                                    <tr>
                                        <td>Category</td>
                                        <td>
                                            <select name="category" onChange={handleChange}>
                                                <option value="default">{data.category}</option>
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
                                        <input type="text" name="price" value={data.price} onChange={handleChange} required />
                                    </td>
                                </tr>
                                <tr>
                                    <td>Discount Percentage</td>
                                    <td>
                                        <input type="text" name="discountPercentage" value={data.discountPercentage} onChange={handleChange} required />
                                    </td>
                                </tr>
                                <tr>
                                    <td>Stock</td>
                                    <td>
                                        <input type="text" name="stock" value={data.stock} onChange={handleChange} required />
                                    </td>
                                </tr>
                                <tr>
                                    <td>Thumbnail</td>
                                    <td>
                                        <input type="text" name="thumbnail" value={data.thumbnail} onChange={handleChange} required />
                                    </td>
                                </tr>
                                <tr>
                                    <td>Description</td>
                                    <td>
                                        <textarea rows={4} name="description" value={data.description} onChange={handleChange} required></textarea>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <div className="addProduct__btn-close" onClick={handleModal}>
                            <AiFillCloseSquare />
                        </div>
                        <input type="submit" value="Change" onSubmit={handleSubmit} />
                    </form>
                </div>
            )}
        </>
    )
}
export default EditProduct;
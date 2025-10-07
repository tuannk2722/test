import { useEffect, useState } from "react";
import EditProduct from "../editProduct";
import '../createProduct/style.scss';
import DeleteProduct from "../deleteProduct";

function Products(props) {
    const { load } = props;

    const [data, setData] = useState([]);
    const [editReload, setEditReload] = useState(false);

    const handleReload = () => {
        setEditReload(!editReload);
    }

    useEffect(() => {
        const fetchApi = () => {
            fetch('https://database-1-1qin.onrender.com/products')
                .then(res => res.json())
                .then(data => {
                    setData(data.reverse());
                })
        }

        fetchApi();

    }, [load, editReload])

    return (
        <>
            <div className="product container-fluid">
                <div className="row">
                    {data.map(item => (
                        <div key={item.id} className="product__item col-xl-2 col-lg-3 col-md-4 col-sm-6 col-12">
                            <div className="product__item-img">
                                <img src={item.thumbnail} alt={item.title} />
                            </div>
                            <div className="product__item-content">
                                <div className="product__title">{item.title}</div>
                                <div className="product__price">Price: {item.price}$</div>
                                <div className="product__discount">{item.discountPercentage}%</div>
                                <div className="product__btns">
                                    <DeleteProduct item={item} onReload={handleReload}/>
                                    <EditProduct item={item} onReload={handleReload}/>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
export default Products;
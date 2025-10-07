import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

function DeleteProduct(props) {
    const { item, onReload } = props;

    const handleClick = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
            }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://database-1-1qin.onrender.com/products/${item.id}`, { method: "DELETE" })
                    .then(res => res.json())
                    .then(data => {
                        onReload();
                        Swal.fire({
                        title: "Deleted!",
                        text: "Your file has been deleted.",
                        icon: "success"
                        });

                    })
            }
        })
    }

    return (
        <>
            <button onClick={handleClick}>Delete</button>
        </>
    )
}
export default DeleteProduct;
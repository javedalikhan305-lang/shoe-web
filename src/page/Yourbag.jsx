import React, { useState } from "react";
import { Link } from "react-router-dom";
import Product from "../component/Product";

const Yourbag = () => {

    // sample cart data
    const [cart, setCart] = useState([
        {
            id: 1,
            brand: "Nike",
            title: "Nike Air Force Premium",
            price: 98.23,
            qty: 1,
            image:
                "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400",
        },
        {
            id: 2,
            brand: "adidas",
            title: "DAILY 3.0 SHOES",
            price: 98.23,
            qty: 1,
            image:
                "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400",
        },
    ]);

    // increase qty
    const increase = (id) => {
        setCart(cart.map(product =>
            product.id === id ? { ...product, qty: product.qty + 1 } : product
        ));
    };

    // decrease qty
    const decrease = (id) => {
        setCart(cart.map(product =>
            product.id === id && product.qty > 1
                ? { ...product, qty: product.qty - 1 }
                : product
        ));
    };

    // remove item
    const removeItem = (id) => {
        setCart(cart.filter(product => product.id !== id));
    };

    // calculations
    const subtotal = cart.reduce(
        (acc, product) => acc + product.price * product.qty,
        0
    );

    const shipping = 20;
    const tax = 6;
    const discount = 6;

    const total = subtotal + shipping + tax - discount;

    return (
        <div className="bg-gray-100 min-h-screen p-6 mt-15">
            <h1 className="text-3xl text-black font-bold mb-6">Your Bag</h1>

            <div className="grid md:grid-cols-3 gap-6">

                {/* LEFT SIDE CART */}
                <div className="md:col-span-2 space-y-6">
                     {cart.map((product) => (
                        <div key={product.id} className="bg-white p-5 rounded-xl shadow flex justify-between items-center">
                            {/* left content  */}
                            <div className="flex gap-5">
                                <img src={product.image}alt=""className="w-28 h-28 object-cover rounded-lg" />

                                <div>
                                    <h2 className="font-bold text-lg">{product.brand}</h2>
                                    <p className="text-gray-500">{product.title}</p>

                                    {/* qty controls */}
                                    <div className="flex items-center gap-4 mt-4">
                                        <button onClick={() => decrease(product.id)} className="border px-3 py-1 rounded">- </button>

                                        <span>{product.qty}</span>

                                        <button onClick={() => increase(product.id)} className="border px-3 py-1 rounded">+</button>

                                        <button onClick={() => removeItem(product.id)} className="underline text-gray-600">Remove </button>
                                    </div>
                                </div>
                            </div>

                            {/* price */}
                            <div className="font-semibold text-lg"> ${(product.price * product.qty)} </div>
                        </div>
                    ))}
                </div>

                {/* RIGHT SIDE SUMMARY */}
                <div className="bg-white p-6 rounded-xl shadow h-fit">
                    <h2 className="text-2xl font-bold mb-6">Summary</h2>

                    <div className="space-y-3">

                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>${subtotal}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Shipping and delivery</span>
                            <span>${shipping}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Tax</span>
                            <span>${tax}</span>
                        </div>

                        <div className="flex justify-between text-orange-500">
                            <span>Discount</span>
                            <span>- ${discount}</span>
                        </div>

                        <hr className="my-4" />

                        <div className="flex justify-between text-xl font-bold">
                            <span>Total</span>
                            <span>${total}</span>
                        </div>

                        <button className="w-full bg-black text-white py-3 rounded-lg mt-6 hover:opacity-90">
                            <Link to={`/`}>
                                Checkout →
                            </Link>
                        </button>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Yourbag;

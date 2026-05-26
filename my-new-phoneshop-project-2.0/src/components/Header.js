import React, { useState, useEffect } from "react";
import logo from '../logo.jpg';
import { FaSearch, FaHeart, FaCartPlus, FaUser, FaPhone, FaPlus, FaDoorClosed } from "react-icons/fa";
import Cart from "./Cart";
import Like from "./Like";



const ShowNullCarts = () => {
    return <h2 className="empty">Товаров нет</h2>;
}



const ShowNullLikes = () => {
    return <h2 className="empty">Товаров нет</h2>;
}

const Header = (props) => {
    const [cartOpen, setCartOpen] = useState(false);
    const [likeOpen, setLikeOpen] = useState(false);

    const handleChange = (e) => {
        const searchQuery = e.target.value;
        props.onSearchChange(searchQuery);
    };
    const ShowCarts = (props) => {
        let PriceAll = 0;
        props.carts.forEach(element => {
            PriceAll += element.price;
        });
    
        return (
            <div>
                <svg className='exit' onClick={() => setCartOpen(!cartOpen)}  xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                  <path fill="#000" d="M9.414 8l4.293-4.293a1 1 0 0 0-1.414-1.414L8 6.586 3.707 2.293a1 1 0 0 0-1.414 1.414L6.586 8l-4.293 4.293a1 1 0 0 0 1.414 1.414L8 9.414l4.293 4.293a1 1 0 0 0 1.414-1.414L9.414 8z" />
                </svg>
                <p className='totalprice'>Total price {PriceAll}</p>
                {props.carts.map(el => {           
                    return <Cart DelCart={props.DelCart} key={el.id} item={el}/> 
                })}
            </div>
        );
    }
    const ShowLikes = (props) => {
        let PriceAll = 0;
        props.likes.forEach(element => {
            PriceAll += element.price;
        });
    
        return (
            <div>
                <svg className='exit'onClick={() => setLikeOpen(!likeOpen)}  xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                  <path fill="#000" d="M9.414 8l4.293-4.293a1 1 0 0 0-1.414-1.414L8 6.586 3.707 2.293a1 1 0 0 0-1.414 1.414L6.586 8l-4.293 4.293a1 1 0 0 0 1.414 1.414L8 9.414l4.293 4.293a1 1 0 0 0 1.414-1.414L9.414 8z" />
                </svg>
                <p className='totalprice'>Total price {PriceAll}</p>
                {props.likes.map(el => {           
                    return <Like DelLikes={props.DelLikes} key={el.id} item={el}/> 
                })}
            </div>
        );
    }

    useEffect(() => {
        function handleClickOutsideCart(event) {
            if (cartOpen) {
                const cartElement = document.querySelector(".shop-cart");
                if (cartElement && !cartElement.contains(event.target)) {
                    setCartOpen(false);
                }
            }
            if (likeOpen) {
                const likeElement = document.querySelector(".shop-like");
                if (likeElement && !likeElement.contains(event.target)) {
                    setLikeOpen(false);
                }
            }
        }

        document.addEventListener("mousedown", handleClickOutsideCart);
        return () => {
            document.removeEventListener("mousedown", handleClickOutsideCart);
        };
    }, [cartOpen, likeOpen]);

    return (
        <header className="header" id="header">
            <title>Phones</title>
            <nav>
                <div className="logo">
                    <img className="logo" src={logo} alt="Logo" />
                </div>                    
                <input onChange={handleChange} className="search-input" />
                <FaSearch className="search-button"/>
                <ul className="ul">
                    <li><FaHeart className={`carticon ${likeOpen && 'active'}`} onClick={() => setLikeOpen(!likeOpen)} size={24}/>Избранное</li>
                    <li><FaCartPlus className={`carticon ${cartOpen && 'active'}`} onClick={() => setCartOpen(!cartOpen)} size={24}/>Корзина</li>
                    <li>{props.isLogged ? <><FaDoorClosed onClick={props.isExitf} className="carticon" size={24}/>Выход</> : <><FaUser onClick={props.toggleLogWindow} className="carticon" size={24}/>Вход</>}</li>
                    <li>{props.isAdmin ? <><FaPlus onClick={props.toggleAddWindow} className="carticon" size={24}/> root </> : null}</li>
                </ul>
                {cartOpen && (
                    <div className="bcshop-cart">
                        <div className="shop-cart">
                            {props.carts.length > 0 ? <ShowCarts DelCart={props.DelCart} carts={props.carts} /> : <ShowNullCarts />}
                            
                        </div>
                    </div>
                )}
                {likeOpen && (
                    <div className="bcshop-like">
                        <div className="shop-like">
                            {props.likes.length > 0 ? <ShowLikes DelLikes={props.DelLikes} likes={props.likes} /> : <ShowNullLikes />}
                        </div>
                    </div>
                )}
                <p className="FaPhonetxt"><FaPhone className="FaPhone"/> 1717 с 08:00 до 00:00</p>
            </nav>
        </header>
    );
}

export default Header;

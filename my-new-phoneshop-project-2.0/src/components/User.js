import React from 'react';
import logo from '../logo.jpg';

const User = ({ logWindowVisible, signWindowVisible, toggleLogWindow, toggleSignWindow, closeWindows, isAdminf, isLoggedf, users, admins, addUser }) => {
    const Lin = () => {
        const InputEmail = document.querySelector('.input-email');
        const InputPassword = document.querySelector('.input-password');
        if (InputEmail && InputPassword) {
            const inputemailValue = InputEmail.value;
            const inputpasswordValue = InputPassword.value;
            users.forEach(el => {
                if (el.email === inputemailValue && el.password === inputpasswordValue) {
                    console.log('Welcome clients');
                    isAdminf(false);
                    isLoggedf();
                }
            });
            admins.forEach(el => {
                if (el.email === inputemailValue && el.password === inputpasswordValue) {
                    console.log('Welcome admins');
                    isAdminf(true);
                    isLoggedf();
                }
            });
            toggleLogWindow();
            // Сброс значений инпутов после нажатия на кнопку
            InputEmail.value = '';
            InputPassword.value = '';
        }
    };
    
    const Sin = () =>{
        const InputSEmail = document.querySelector('.input-email1');
        const InputSPassword1 = document.querySelector('.input-password1');
        const InputSPassword2 = document.querySelector('.double-input-password');
        const InputSName = document.querySelector('.input-name');
        if(InputSEmail && InputSPassword1 && InputSPassword2 && InputSName){
            const inputsemailValue = InputSEmail.value;
            const inputspassword1Value = InputSPassword1.value;
            const inputspassword2Value = InputSPassword2.value;
            const inputsnameValue = InputSName.value;
            if (inputspassword1Value === inputspassword2Value) {
                addUser({
                    name: inputsnameValue,
                    email: inputsemailValue,
                    password: inputspassword1Value
                });
            }
        }
        setTimeout(() => {
            toggleSignWindow();
            InputSEmail.value = '';
            InputSPassword1.value = '';
            InputSPassword2.value = '';
            InputSName.value = '';
        }, 100);
    }
    
    return ( (logWindowVisible || signWindowVisible) &&
        <div className='ZZAA' id='usr'>
            <div className={logWindowVisible ? 'window-log visible' : 'window-log'}>
                <div className='bcZZAA'>
                {/* <div className="logotip"><img className="logotip-img" src={logo}/></div> */}
                <div className="close-window"><a href="#">
                    <svg onClick={closeWindows} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                        <path fill="#000" d="M9.414 8l4.293-4.293a1 1 0 0 0-1.414-1.414L8 6.586 3.707 2.293a1 1 0 0 0-1.414 1.414L6.586 8l-4.293 4.293a1 1 0 0 0 1.414 1.414L8 9.414l4.293 4.293a1 1 0 0 0 1.414-1.414L9.414 8z"/>
                    </svg>
                </a>
                </div>
                <h1 className="L-in">Вход</h1>
                <div className="inputs">            
                    <input placeholder="Email" type="email" id="input" className="input-email"/><br/><br/>
                    <input placeholder="Password" type="password" id="input" className="input-password"/><br/><br/>
                </div>
                <div className="restore">
                    <a href="helpDANA.com" className="restore-accaunt-password" id="restore-accaunt">Забыли пароль</a>
                    <a href="helpDANA.com" className="restore-accaunt-email" id="restore-accaunt">Забыли почту</a>
                </div>
                <div className="buttons">
                <button className="button-s-in" onClick={toggleSignWindow}>Регистрация</button><br/><br/>
                <button className="button-l-in" onClick={Lin}>Войти</button>

                </div>        
            </div>
            
            <div className={signWindowVisible ? 'window-sign visible' : 'window-sign'}>
                {/* <div className="logotip"><img className="logotip-img" src={logo}/></div> */}
                <div className="close-window" id="close-window-double"><a href="#">
                    <svg onClick={toggleSignWindow} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                        <path fill="#000" d="M9.414 8l4.293-4.293a1 1 0 0 0-1.414-1.414L8 6.586 3.707 2.293a1 1 0 0 0-1.414 1.414L6.586 8l-4.293 4.293a1 1 0 0 0 1.414 1.414L8 9.414l4.293 4.293a1 1 0 0 0 1.414-1.414L9.414 8z"/>
                    </svg>
                </a>
                </div>
                <h1 className="S-in">Регистрация</h1>
                <div className="Inputs">  
                    <input placeholder="Name" type="name" id="input" className="input-name"/><br/><br/>          
                    <input placeholder="Email" type="email" id="input" className="input-email1"/><br/><br/>
                </div>
                <div className="InputsDuo">
                    <input placeholder="Password" type="password" id="input" className="input-password1"/><br/><br/>
                    <input placeholder="Dual password" type="password" id="input" className="double-input-password"/><br/><br/>
                </div>
                <div className="Buttons">
                    <button className="button-s-in-end" onClick={Sin}>Зарегистрироваться</button><br/><br/>
                    <button className="button-l-in-end" onClick={toggleLogWindow}>Уже есть аккаунт</button>
                </div></div>
            </div>
        </div>
);
}

export default User;

import Logo from '../../assets/conjunto.png';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginWithEmailPassword } from '../../utils/auth';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/Button';
import Logotype from '../../components/Logotype';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    const handleLogin = async () => {
        if (!email || !password) {
            setErrorMessage("Por favor, completa todos los campos.");
            return;
        }
      
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setErrorMessage("Correo no válido.");
            return;
        }
      
        setIsLoading(true);
        setErrorMessage("");
      
        try {
            const user = await loginWithEmailPassword(email, password);
            
            // if(user.role== "ADMINISTRADOR"){
            //     localStorage.setItem("userRole", 1);
            // }else if(user.role== "RESIDENTE"){
            //     localStorage.setItem("userRole", 2);
            // } else if(user.role== "VIGILANTE"){
            //     localStorage.setItem("userRole", 3);
            // }
            switch(user.role){
                case "ADMINISTRADOR":
                    navigate("/admin/dashboard");
                    break;
                case "RESIDENTE": 
                    navigate("/residente/dashboard");
                    break;
                case "VIGILANTE":
                    navigate("/vigilante/dashboard");
                    break;
            }
        } catch (error) {
            setErrorMessage(error.message || "Error al iniciar sesión.");
        } finally {
            setIsLoading(false);
        }
    };      

    return (
        <div className="h-full w-full flex items-center justify-center">
            <div className="bg-gradient-to-b from-blue-500 to-blue-700 h-full w-3/7 p-20 hidden flex-col box-border lg:display-block lg:flex lg:items-center lg:justify-center lg:w-3/7 lg:h-screen">
                <Logotype text="Conjunto Residencial" />
                <div className='h-full flex flex-col justify-around'>
                    <div className="w-full h-7/15 flex items-center justify-center">
                        <img src={Logo} alt=""/>
                    </div>
                    <div className='w-full h-fit flex items-start flex-col text-sky-50' style={{ fontFamily: 'Inter, sans-serif' }}>
                        <div className='mb-5 text-[2em]'>
                            <h1>¡Bienvenido!</h1>
                        </div>
                        <div className='text-[1.2em]'>
                            <p>Ingresa a tu cuenta para disfrutar de los mejores beneficios de tu conjunto.</p>  
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full h-screen shadow-xl/90 p-10 lg:p-20 flex flex-col justify-start items-center lg:w-3/4 lg:items-start overflow-auto">
                <div className='w-full h-full lg:w-3/4 flex flex-col gap-5'>
                    <Logotype text="Conjunto Residencial" isMobile={true}/>
                    <div className='mt-auto mb-auto w-full lg:w-5/6'>
                        <div className='w-full h-fit text-[2.2em] font-bold text-blue-600'>
                            <h3>Inicia sesión</h3>
                        </div>
                        <div className='w-full text-[1.2em] mb-5 text-gray-700'>
                            <p>Ingresa a tu cuenta para disfrutar de los mejores beneficios de tu conjunto.</p> 
                        </div>
                        <div>
                            <FormInput id='email' label='Correo electrónico' value={email} onChange={(e) => setEmail(e.target.value)}/>
                            <FormInput id='password' label='Contraseña' type='password' value={password} onChange={(e) => setPassword(e.target.value)}/>
                            <div className='text-red-500 text-[1em] font-semibold'>
                                <p>{errorMessage}</p>
                            </div>
                            <PrimaryButton onClick={handleLogin} isLoading={isLoading} variant="primary">
                                Iniciar sesión
                            </PrimaryButton>
                        </div>
                        <div className="flex items-center gap-4 my-6">
                            <hr className="flex-grow border-t border-gray-300" />
                            <span className="text-gray-500 text-sm">Ó</span>
                            <hr className="flex-grow border-t border-gray-300" />
                        </div>
                    </div>
                    <div className='flex items-center gap-4 my-6 lg:w-5/6 pb-20'>
                        <span className="text-blue-600 text-l underline"><a href="">¿Olvidaste tu contraseña?</a></span>
                        <hr className="flex-grow border-t border-gray-300" />
                        <span className="text-blue-600 text-l underline"><a href="">¿Ayuda?</a></span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
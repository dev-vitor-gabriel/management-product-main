import { createContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { clearStoredSession, isAcceptableToken, parseStoredJson } from '../../utils/session';


import { toast } from 'react-toastify';

export const AuthContext = createContext({});

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [userAuthorization, setUserAuthorization] = useState(null);
    const [userMenu, setUserMenu] = useState([]);

    const [loading, setLoading] = useState(true);
    const [loadingAuth, setLoadingAuth] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const authorization = parseStoredJson(localStorage.getItem('authorization'));
        const storedUser = parseStoredJson(localStorage.getItem('user'));
        const storedMenu = parseStoredJson(localStorage.getItem('menu'));
        const sessionIsValid = isAcceptableToken(authorization?.token)
            && storedUser
            && typeof storedUser === 'object'
            && !Array.isArray(storedUser);

        if (!sessionIsValid) {
            clearStoredSession();
            setUser(null);
            setUserAuthorization(null);
            setUserMenu([]);
            setLoading(false);
            return;
        }

        setUser(storedUser);
        setUserAuthorization(authorization);
        setUserMenu(Array.isArray(storedMenu) ? storedMenu : []);
        setLoading(false);
    }, [])

    async function signUp(data) {
        setLoadingAuth(true);
        await api.post('/auth/register', {
            "name": data.name,
            "email": data.email,
            "password": data.password,
        }).then(l => {
            toast.success('Cadastro realizado com sucesso!');
            setLoadingAuth(false);
            navigate("/login");
        }).catch(l => {
            setLoadingAuth(false);
            toast.error(l.response.data.message);
        })

    }

    async function signIn(data) {
        setLoadingAuth(true);
        await api.post('/auth/login', {
            "email": data.email,
            "password": data.password,
        })
            .then((value) => {
                const authorization = value?.data?.authorization;
                const nextUser = value?.data?.user;
                const nextMenu = value?.data?.menu;

                if (!isAcceptableToken(authorization?.token) || !nextUser || typeof nextUser !== 'object') {
                    clearStoredSession();
                    toast.error('Não foi possível iniciar a sessão.');
                    setLoadingAuth(false);
                    return;
                }

                setUser(nextUser);
                setUserAuthorization(authorization);
                setUserMenu(Array.isArray(nextMenu) ? nextMenu : []);

                storageUser(nextUser);
                storageUserMenu(Array.isArray(nextMenu) ? nextMenu : []);
                storageAuthorization(authorization);

                toast.success('Seja bem vindo, ' + nextUser.name + "!");
                setLoadingAuth(false);
                navigate('/');
            })
            .catch((error) => {
                toast.error('Email ou senha incorreto!');
                setLoadingAuth(false);
                return null;
            })
    }

    function logout() {
        clearStoredSession();
        setUser(null);
        setUserAuthorization(null);
        setUserMenu([]);
        navigate("/login");
    }

    function storageUser(data) {
        localStorage.setItem('user', JSON.stringify(data));
    }

    function storageUserMenu(data) {
        localStorage.setItem('menu', JSON.stringify(data));
    }

    function storageAuthorization(data) {
        localStorage.setItem('authorization', JSON.stringify(data));
    }

    return (
        <AuthContext.Provider value={{
            signed: Boolean(user && isAcceptableToken(userAuthorization?.token)),
            user,
            userAuthorization,
            loading,
            loadingAuth,
            signIn,
            signUp,
            logout,
            userMenu,
            setUserMenu
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;

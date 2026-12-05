import React, { useState, useContext } from "react";

import { MdEmail, MdLock } from 'react-icons/md';

import { AuthContext } from "../../contexts/auth";

import {
    LoginPage,
    BrandPanel,
    BrandMark,
    BrandCopy,
    BrandFoot,
    FormPanel,
    ContainerLogin,
    Form,
    FormTitle,
    FormHint,
    Input,
    BoxLink,
    Button
} from './style';

import logo from '../../assets/logo-omnigest-dark.png';

function Login() {

    const { signIn, loadingAuth } = useContext(AuthContext);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleSignIn(event) {
        event.preventDefault();

        signIn({ email, password })

        setPassword('');
    }

    return (
        <LoginPage>
            <BrandPanel>
                <BrandMark src={logo} alt="Omnigest" />
                <BrandCopy>
                    <h1>Operação, estoque e financeiro no mesmo lugar.</h1>
                    <p>Acompanhe serviços, movimentações e o caixa sem perder o contexto da empresa.</p>
                </BrandCopy>
                <BrandFoot>Omnigest ERP</BrandFoot>
            </BrandPanel>
            <FormPanel>
                <ContainerLogin>
                    <Form onSubmit={handleSignIn}>
                        <FormTitle>Entrar</FormTitle>
                        <FormHint>Use o e-mail e a senha da sua conta.</FormHint>

                        <Input>
                            <MdEmail size={18} color="#7c3aed" />
                            <input
                                required
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </Input>
                        <Input>
                            <MdLock size={18} color="#7c3aed" />
                            <input
                                required
                                type="password"
                                placeholder="Senha"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </Input>

                        <BoxLink textalign="right">
                            <a href="#">Esqueceu sua senha?</a>
                        </BoxLink>

                        <Button type="submit">{loadingAuth ? <span>Carregando...</span> : <span>Entrar</span>}</Button>
                    </Form>
                </ContainerLogin>
            </FormPanel>
        </LoginPage>
    )
}

export default Login;

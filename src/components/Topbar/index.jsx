import React, { useContext, useState } from "react";

import {
    DropdownProfile,
    Header,
    Menu,
    Profile
} from './style';

import { MdLogout, MdOutlinePerson } from 'react-icons/md';
import { baseUrlImg } from "../../utils/baseUrlImg";
import imgAvatar from '../../assets/avatar.png';

import { AuthContext } from "../../contexts/auth";
import { PaginationContext } from "../../contexts/pagination";
import Breadcrumb from "../Breadcrumb";
import Title from "../Title";

function profileImageSrc(file) {
    if (typeof file !== 'string') return imgAvatar;
    if (!/^[A-Za-z0-9][A-Za-z0-9/._-]*$/.test(file)) return imgAvatar;
    if (file.includes('..') || file.includes('//')) return imgAvatar;
    return `${baseUrlImg}${file}`;
}

export default function Topbar() {

    const { user, logout } = useContext(AuthContext);
    const { title, breadItens } = useContext(PaginationContext);

    const avatarSrc = profileImageSrc(user?.url_img_user);

    const [showMenuProfile, setShowMenuProfile] = useState(false);

    function handleShowMenuProfile() {
        setShowMenuProfile(!showMenuProfile);
    }

    function handleLogout() {
        logout();
    }

    return (
        <Header>
            <div>
                <Title>{title}</Title>
                <Breadcrumb breadItens={breadItens} />
            </div>

            <Menu>
                <Profile onClick={handleShowMenuProfile} type="button">
                    <img
                        src={avatarSrc}
                        alt=""
                        onError={(event) => {
                            event.currentTarget.src = imgAvatar;
                        }}
                    />
                    <span className="name">{user?.name || "Conta"}</span>
                </Profile>

                {showMenuProfile &&
                    <DropdownProfile>
                        <div className="box-profile-info">
                            <h5>{user?.name}</h5>
                            <span>{user?.email}</span>
                        </div>
                        <a href="#">
                            <MdOutlinePerson size={18} />
                            <span>Perfil</span>
                        </a>
                        <button className="menu-action logout" type="button" onClick={handleLogout}>
                            <MdLogout size={18} />
                            <span>Sair</span>
                        </button>
                    </DropdownProfile>
                }
            </Menu>
        </Header>
    )
}

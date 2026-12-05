import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Container, FlexRowStart, MenuTitle } from './style';

import SubMenu from "../SubMenu";

import {
    MdKeyboardArrowDown,
    MdKeyboardArrowRight,
} from 'react-icons/md';
import Icon from "../Icons";
import { PaginationContext } from "../../contexts/pagination";
import { isInternalPath } from "../../utils/internalPath";

function containsPath(menu, pathname) {
    if (menu?.path_menu_mnu && menu.path_menu_mnu === pathname) return true;
    return (menu?.children || []).some((child) => containsPath(child, pathname));
}

export default function Menu({ menu }) {
    const location = useLocation();
    const navigate = useNavigate();
    const { handlePagination } = useContext(PaginationContext);
    const active = containsPath(menu, location.pathname);
    const [showMenu, setShowMenu] = useState(active);

    useEffect(() => {
        if (containsPath(menu, location.pathname)) {
            setShowMenu(true);
        }
    }, [location.pathname, menu]);

    function handleShowMenu() {
        setShowMenu(!showMenu);
    }

    function openLeaf() {
        if (!isInternalPath(menu.path_menu_mnu)) return;
        navigate(menu.path_menu_mnu);
        handlePagination(menu.des_menu_mnu, [menu.des_menu_mnu]);
    }

    return (
        <Container>
            {menu.children ?
                <div className={`menu-item${active ? " active" : ""}`} onClick={() => handleShowMenu()}>
                    <FlexRowStart>
                        <Icon icon={menu.icon_menu_mnu} />
                        <MenuTitle>{menu.des_menu_mnu}</MenuTitle>
                    </FlexRowStart>
                    {showMenu ? <MdKeyboardArrowDown size={18} /> : <MdKeyboardArrowRight size={18} />}
                </div>
                :
                <div className={`menu-item${active ? " active" : ""}`} onClick={openLeaf}>
                    <FlexRowStart>
                        <Icon icon={menu.icon_menu_mnu} />
                        <MenuTitle>{menu.des_menu_mnu}</MenuTitle>
                    </FlexRowStart>
                </div>
            }

            {showMenu && menu.children && menu.children.map((item, index) => (
                <SubMenu key={index} title={menu.des_menu_mnu} submenu={item} />
            ))}
        </Container>
    )
}

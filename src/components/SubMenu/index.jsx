import React, { useState, useContext, useEffect } from "react";

import { Container, FlexRowStart, MenuItem, MenuTitle } from './style';

import { PaginationContext } from "../../contexts/pagination"; 

import SubMenuItem from "../SubMenuItem";

import {
    MdKeyboardArrowDown,
    MdKeyboardArrowRight
} from 'react-icons/md';
import { useLocation, useNavigate } from "react-router-dom";
import Icon from "../Icons";
import { isInternalPath } from "../../utils/internalPath";

function containsPath(menu, pathname) {
    if (menu?.path_menu_mnu && menu.path_menu_mnu === pathname) return true;
    return (menu?.children || []).some((child) => containsPath(child, pathname));
}

export default function SubMenu({title, submenu}) {
    const location = useLocation();
    const active = containsPath(submenu, location.pathname);
    const [showMenu, setShowMenu] = useState(active);

    const navigate = useNavigate();

    const { handlePagination } = useContext(PaginationContext);

    useEffect(() => {
        if (containsPath(submenu, location.pathname)) {
            setShowMenu(true);
        }
    }, [location.pathname, submenu]);

    function handleShowMenu() {
        setShowMenu(!showMenu);
    }
    
    return(
        <Container> 
            {submenu.children?
                <div className={`submenu-item${active ? " active" : ""}`} onClick={() => handleShowMenu()}>
                    <FlexRowStart>
                        <Icon icon={submenu.icon_menu_mnu} />
                        <MenuTitle hasChildren={true}>{submenu.des_menu_mnu}</MenuTitle>
                    </FlexRowStart>
                    {showMenu? <MdKeyboardArrowDown size={18} /> : <MdKeyboardArrowRight size={18} />}
                </div>
            :
                <MenuItem $active={location.pathname === submenu.path_menu_mnu} onClick={()=> {
                    if (!isInternalPath(submenu.path_menu_mnu)) return;
                    navigate(submenu.path_menu_mnu)
                    handlePagination(title, [title, submenu.des_menu_mnu])
                }}>
                    <Icon icon={submenu.icon_menu_mnu} /><span>{submenu.des_menu_mnu}</span>
                </MenuItem>
            }

            {showMenu && submenu.children && submenu.children.map((item, index) => (
                <SubMenuItem key={index} title={submenu.des_menu_mnu} subMenuItem={item}/>
            ))}
        </Container>
    )
}
import React, {useContext} from "react";

import { PaginationContext } from "../../contexts/pagination";

import { useLocation, useNavigate } from "react-router-dom";
import Icon from "../Icons";
import { Container, MenuItem } from './style';
import { isInternalPath } from "../../utils/internalPath";

export default function SubMenuItem({title, subMenuItem}) {

    const navigate = useNavigate();
    const location = useLocation();

    const {handlePagination} = useContext(PaginationContext);

    return(
        <Container>
            <MenuItem $active={location.pathname === subMenuItem.path_menu_mnu} onClick={()=> {
                if (!isInternalPath(subMenuItem.path_menu_mnu)) return;
                navigate(subMenuItem.path_menu_mnu)
                handlePagination(title, [title, subMenuItem.des_menu_mnu])
            }}>
                <Icon icon={subMenuItem.icon_menu_mnu} />
                <span>{subMenuItem.des_menu_mnu}</span>
            </MenuItem>
        </Container>
    )
}
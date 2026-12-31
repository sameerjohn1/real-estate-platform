import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineHome } from 'react-icons/hi';
import { logoStyles as s } from '../../assets/dummyStyles';

const Logo = ({ fontSize = '1.5rem', iconSize = 24 }) => {
    return (
        <Link to="/" className={s.link} style={{ fontSize }}>
            <div className={s.iconWrapper}>
                <HiOutlineHome size={iconSize} />
            </div>
            <span className={s.text}>RealEstate</span>
        </Link>
    );
};

export default Logo;

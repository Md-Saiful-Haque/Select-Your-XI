import React from 'react';
import navImg from '../../assets/logo.png'
import dollerImg from '../../assets/dollar.png'

const Nav = ({availAbleBalance}) => {
    return (
        <nav className='max-w-[1250px] mx-auto mt-5'>
        <div className="navbar">
          <div className="flex-1">
            <a className="btn btn-ghost text-xl">
              <img src={navImg} alt="" />
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span>{availAbleBalance}</span>
            <span>Coin</span>
            <img src={dollerImg} alt="" />
          </div>
        </div>
      </nav>
    );
};

export default Nav;
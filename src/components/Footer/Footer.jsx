import React from 'react';
import footerImg from '../../assets/logo-footer.png'
import Newsletter from '../Newletter/Newsletter';

const Footer = () => {
    return (
        <div className='bg-[#06091A] relative'>
           <div className='max-w-[1250px] mx-auto'>
            <Newsletter></Newsletter>
            <div className='flex justify-center items-center'>
                <img src={footerImg} alt="" className='md:mt-48 mt-60'/>
            </div>
            <div className='flex md:flex-row flex-col justify-between mt-12 p-5 md:p-0'>
               <div className='text-white'>
                <h4 className='font-semibold'>About Us</h4>
                <p className='my-4'>We are a passionate team <br/>dedicated to providing the best <br/>services to our customers.</p>
               </div>
               <div className='text-white'>
                <h4 className='font-semibold'>Quick Links</h4>
                <ul className='list-disc p-7'>
                    <li><a href="">Home</a></li>
                    <li><a href="">Service</a></li>
                    <li><a href="">About</a></li>
                    <li><a href="">Contact</a></li>
                </ul>
               </div>
               <div>
                <h4 className='font-semibold text-white'>Subscribe</h4>
                <p className='text-white my-4'>Subscribe to our newsletter for the latest updates.</p>
                <fieldset>
                <input type="text" placeholder='Enter your email' className='border-2 border-gray-300 rounded-xl py-2 pl-3 text-white'/>
                <button className='bg-[#9d875f] py-2 px-5 rounded-xl'>Subscribe</button>
                </fieldset>
               </div>
            </div>
           </div> 
           <div className='text-center mt-6 p-8 text-white border-t-2 border-gray-800'>
            <p>@2024 Your Company All Rights Reserved.</p>
           </div>
        </div>
    );
};

export default Footer;
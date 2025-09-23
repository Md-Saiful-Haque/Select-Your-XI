import React from 'react';
import bannerShadow from '../../assets/bg-shadow.png'

const Newsletter = () => {
    return (
        <div className='max-w-[1250px] mx-auto rounded-[24px] mt-48 text-center p-4 bg-[#ffffff40]  border-4 border-white w-full absolute -top-90 left-0 right-0'>
            <div className=' rounded-[24px] bg-white text-center p-20  w-full ' style={{ backgroundImage: `url(${bannerShadow})`}}>
            <h2 className='text-3xl font-bold'>Subscribe to our Newsletter</h2>
            <p className='my-3'>Get the latest updates and news right in your inbox!</p>
            <fieldset>
                <input type="text" placeholder='Enter your email' className='border-2 border-gray-300 rounded-xl py-2 pl-3 pr-24'/>
                <button className='bg-[#9d875f] ml-2 py-2 px-5 rounded-xl'>Subscribe</button>
            </fieldset>
        </div>
        </div>
    );
};

export default Newsletter;
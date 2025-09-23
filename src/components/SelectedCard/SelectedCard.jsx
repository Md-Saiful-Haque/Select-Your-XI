import React from 'react';
import deleteImg from '../../assets/Vector.png'

const SelectedCard = ({purchasedPlayer , removePlayer}) => {
    //console.log(purchasedPlayer)
    const handleRemove = () => {
       removePlayer(purchasedPlayer)
    }
    return (
        <div className='flex justify-between items-center mt-7 p-4 border-2 border-gray-200 rounded-[16px]'>
                <div className='flex items-center gap-4'>
                    <img src={purchasedPlayer.player_image} alt="" className='w-[80px] h-[80px] rounded-[16px]' />
                    <div>
                        <h3 className='font-semibold text-xl'>{purchasedPlayer.player_name}</h3>
                        <p>{purchasedPlayer.batting_style}</p>
                    </div>
                </div>
                <div onClick={handleRemove}>
                    <img src={deleteImg} alt="" />
                </div>
            </div>
    );
};

export default SelectedCard;
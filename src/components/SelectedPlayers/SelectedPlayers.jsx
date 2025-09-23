import React from 'react';
import SelectedCard from '../SelectedCard/SelectedCard';

const SelectedPlayers = ({purchasedPlayers , removePlayer}) => {
    console.log(purchasedPlayers)
    return (
        <div className='max-w-[1250px] mx-auto mb-60'>
            {
                purchasedPlayers.map(purchasedPlayer => <SelectedCard removePlayer={removePlayer} purchasedPlayer={purchasedPlayer}></SelectedCard>)
            } 
        </div>
    );
};

export default SelectedPlayers;
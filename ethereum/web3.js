import Web3 from 'web3';

let web3;
if(typeof window!=='undefined' && typeof window.web3!=='undefined'){
    window.addEventListener('load', async () => {
        // Modern dapp browsers...
        if (window.ethereum) {
            window.web3 = new Web3(window.ethereum);
            try {
                // Request account access if needed
                await window.ethereum.enable();
                // Acccounts now exposed
                
            } catch (error) {
                console.log("Permission denied!")
                
            }
        }
        
    });
    web3=new Web3(window.web3.currentProvider);
}
else{
    console.log('Connecting to blockchain network...');
    
    // Try Polygon Mumbai first, fallback to local Ganache
    try {
        const provider = new Web3.providers.HttpProvider(
            'https://polygon-mumbai.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161'
        );
        web3 = new Web3(provider);
        console.log('Connected to Polygon Mumbai testnet');
    } catch (error) {
        console.log('Polygon connection failed, trying local Ganache...');
        try {
            const provider = new Web3.providers.HttpProvider('http://localhost:8545');
            web3 = new Web3(provider);
            console.log('Connected to local Ganache');
        } catch (localError) {
            console.error('Both Polygon and local connections failed:', localError);
            // Use a simple provider as last resort
            const provider = new Web3.providers.HttpProvider('http://localhost:8545');
            web3 = new Web3(provider);
        }
    }
}

export default web3;
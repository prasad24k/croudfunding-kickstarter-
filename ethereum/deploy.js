const HDWalletProvider = require("truffle-hdwallet-provider");
const Web3 = require("web3");
const compiledFactory = require("./build/CampaignFactory.json");

// Try multiple networks for deployment
let provider;
try {
    provider = new HDWalletProvider(
        "nurse oven cream donor desert they stamp that heart layer medal jealous",
        "https://polygon-mumbai.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161"
    );
    console.log('Using Polygon Mumbai for deployment');
} catch (error) {
    console.log('Polygon deployment failed, using local Ganache...');
    provider = new HDWalletProvider(
        "nurse oven cream donor desert they stamp that heart layer medal jealous",
        "http://localhost:8545"
    );
}
const web3 = new Web3(provider);

const deploy = async () => {
    console.log("hello");
    const accounts = await web3.eth.getAccounts();
    console.log("Attemptng to deploy a contract", accounts[0]);

    const result = await new web3.eth.Contract(
        JSON.parse(compiledFactory.interface)
    )
        .deploy({
            data: compiledFactory.bytecode
        })
        .send({ gas: "1000000", from: accounts[0] });
    // console.log(interface);
    console.log("Contracts deployed to", result.options.address);
};
deploy();
// old eth  0x5C95Cd3656196b82C861402c505B1DDB849FDAd7
//  new eth 0x76E4990eA2a0Ee8C1E340B2E1392EaACC9b7bf26
// Matic   0x5E07d8d042d61d5100762bcC079eeFf42F4F1622
// Matic1 0x062f7D84b3951e2acA95369878ef179597c863c2
// Matic v2 0x5E07d8d042d61d5100762bcC079eeFf42F4F1622